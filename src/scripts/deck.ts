// The landing as a deck of full-screen pages: one wheel notch, key or swipe moves one page,
// and the next page paints in over the last with an ink wipe (CSS in Landing.astro).
// Pages sharing a `data-chapter` are side pages: they turn sideways (←/→, horizontal swipe or
// trackpad, their arrows), and scrolling walks through them too, so none is ever skipped.
// Started only when <html> has `deck-on` (wide screen, motion allowed; see Base.astro).
// Each move dispatches `deck:page` on window; the 3D phone and the go-to demo follow it.

export interface DeckPage {
  index: number;
  page: HTMLElement;
}

/** Pixels of wheel travel that make one page turn. */
const WHEEL_STEP = 50;
/** Wheel silence needed after a turn before the next one, so trackpad momentum can't skip pages. */
const QUIET_MS = 180;
/** Upper bound on a turn, in case `animationend` never fires. */
const TURN_MS = 1300;

export function startDeck(pages: HTMLElement[], rail: HTMLElement | null) {
  const root = document.documentElement;
  const buttons = rail ? [...rail.querySelectorAll<HTMLButtonElement>('button[data-to]')] : [];
  let index = -1;
  let busy = false;
  let quietUntil = 0;
  let wheel = 0;
  let lastWheel = 0;
  /** A turn asked for during another one runs when it ends. */
  let pending: { to: number; focus: boolean } | null = null;

  /** The brush paints the page's headings once it has arrived. */
  const ink = (page: HTMLElement) => page.querySelectorAll('.ink').forEach((el) => el.classList.add('inked'));

  /** Is there a side page in this direction (1 next, -1 previous) within the current chapter? */
  const side = (dir: number) => !!pages[index + dir] && pages[index + dir].dataset.chapter === pages[index].dataset.chapter;

  function go(to: number, focus = false) {
    to = Math.max(0, Math.min(pages.length - 1, to));
    if (busy) {
      pending = { to, focus };
      return;
    }
    if (to === index) return;
    const prev = pages[index];
    const next = pages[to];
    const down = to > index;
    const sideways = !!prev && prev.dataset.chapter === next.dataset.chapter;
    index = to;

    // Focus inside the page going inert would fall to <body>: move it along.
    if (prev?.contains(document.activeElement)) focus = true;
    for (const p of pages) p.inert = p !== next;
    next.scrollTop = 0;
    next.classList.add('is-active');
    // The header takes the page's ground where the wipe reaches it: at the start going down, at the end going up.
    const ground = () => {
      root.dataset.ground = next.dataset.ground ?? 'light';
      root.style.setProperty('--ground', getComputedStyle(next).backgroundColor);
    };
    if (down || !prev) ground();
    buttons.forEach((b) =>
      b.dataset.to === next.dataset.chapter ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'),
    );
    history.replaceState(null, '', to === 0 ? location.pathname : `#${next.id}`);
    dispatchEvent(new CustomEvent<DeckPage>('deck:page', { detail: { index: to, page: next } }));

    if (focus) {
      const target = next.querySelector<HTMLElement>('h1, h2') ?? next;
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }

    if (!prev) {
      ink(next);
      return;
    }
    busy = true;
    prev.classList.replace('is-active', 'is-leaving');
    const wipe = sideways ? (down ? 'left' : 'right') : down ? 'down' : 'up';
    next.classList.add('is-entering', wipe);
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      prev.classList.remove('is-leaving');
      next.classList.remove('is-entering', wipe);
      busy = false;
      quietUntil = performance.now() + QUIET_MS;
      ground();
      ink(next);
      if (pending) {
        const { to, focus } = pending;
        pending = null;
        go(to, focus);
      }
    };
    next.addEventListener('animationend', (e) => e.target === next && finish());
    setTimeout(finish, TURN_MS);
  }

  /** Can the active page still scroll in this direction? Then it scrolls before the deck turns. */
  const canScroll = (dir: number) => {
    const p = pages[index];
    // A few pixels of rounding overflow don't count as scrollable.
    return dir > 0 ? p.scrollTop + p.clientHeight < p.scrollHeight - 4 : p.scrollTop > 4;
  };

  addEventListener(
    'wheel',
    (e) => {
      // A sideways trackpad scroll turns side pages; elsewhere it is left alone.
      const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const delta = sideways ? e.deltaX : e.deltaY;
      if (e.ctrlKey || !delta) return; // pinch-zoom
      const dir = Math.sign(delta);
      if (sideways && !busy && !side(dir)) return;
      const now = performance.now();
      if (now - lastWheel > QUIET_MS) wheel = 0;
      lastWheel = now;
      if (!sideways && !busy && canScroll(dir)) {
        // The page scrolls natively; its leftover momentum must not turn the deck at the edge.
        quietUntil = now + QUIET_MS;
        wheel = 0;
        return;
      }
      e.preventDefault();
      if (busy || now < quietUntil) {
        quietUntil = now + QUIET_MS;
        wheel = 0;
        return;
      }
      wheel += delta;
      if (Math.abs(wheel) >= WHEEL_STEP) {
        go(index + Math.sign(wheel));
        wheel = 0;
      }
    },
    { passive: false },
  );

  addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target as HTMLElement;
    if (t.closest('input, textarea, select, [contenteditable]')) return;
    const space = e.key === ' ' && !t.closest('a, button');
    const dir =
      e.key === 'ArrowDown' || e.key === 'PageDown' || (space && !e.shiftKey)
        ? 1
        : e.key === 'ArrowUp' || e.key === 'PageUp' || (space && e.shiftKey)
          ? -1
          : 0;
    const across = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (across && side(across)) {
      e.preventDefault();
      go(index + across, true);
    } else if (dir) {
      e.preventDefault();
      if (canScroll(dir)) {
        const p = pages[index];
        p.scrollBy({ top: dir * (e.key.startsWith('Arrow') ? 80 : p.clientHeight * 0.85), behavior: 'smooth' });
      } else go(index + dir, true);
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      go(e.key === 'Home' ? 0 : pages.length - 1, true);
    }
  });

  // Swipes. Vertical: a page that can still scroll scrolls; the swipe turns it only when it
  // started at that edge. Horizontal: turns side pages, unless it starts at the screen's edge,
  // where iOS means "back".
  let touchX = 0;
  let touchY = 0;
  let edge = { down: false, up: false };
  addEventListener('touchstart', (e) => {
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
    edge = { down: !canScroll(1), up: !canScroll(-1) };
  });
  addEventListener('touchend', (e) => {
    const dx = touchX - e.changedTouches[0].clientX;
    const dy = touchY - e.changedTouches[0].clientY;
    if (Math.abs(dx) > Math.abs(dy)) {
      const fromEdge = touchX < 24 || touchX > innerWidth - 24;
      if (Math.abs(dx) > 50 && !fromEdge && side(Math.sign(dx))) go(index + Math.sign(dx));
    } else if (dy > 50 && edge.down) go(index + 1);
    else if (dy < -50 && edge.up) go(index - 1);
  });

  buttons.forEach((b) => b.addEventListener('click', () => go(pages.findIndex((p) => p.id === b.dataset.to), true)));

  // In-page links (#download) turn the deck instead of scrolling.
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    const i = a ? pages.findIndex((p) => `#${p.id}` === a.getAttribute('href')) : -1;
    if (i < 0) return;
    e.preventDefault();
    go(i, true);
    // From a side page's arrows or marks, keyboard focus stays on the same control of the new page.
    const nav = a?.closest('.sides');
    if (nav && index === i) {
      const links = [...nav.querySelectorAll('a')];
      const twin = pages[i].querySelectorAll<HTMLElement>('.sides a')[links.indexOf(a!)];
      (twin?.classList.contains('off') ? pages[i].querySelector<HTMLElement>('.sides [aria-current]') : twin)?.focus({
        preventScroll: true,
      });
    }
  });

  const fromHash = () => Math.max(0, pages.findIndex((p) => `#${p.id}` === location.hash));
  addEventListener('hashchange', () => go(fromHash()));
  go(fromHash());
}
