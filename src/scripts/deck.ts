// The landing as a deck of full-screen pages: one wheel notch, key or swipe moves one page,
// and the next page paints in over the last with an ink wipe (CSS in Landing.astro).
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
  function ink(page: HTMLElement) {
    // With the phone running, the Study page inks the part its screen shows (see Landing.astro).
    const byPhone = root.classList.contains('stage-on');
    page.querySelectorAll('.ink').forEach((el) => {
      if (!(byPhone && el.closest('[data-part]'))) el.classList.add('inked');
    });
  }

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
    buttons.forEach((b, i) => (i === to ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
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
    next.classList.add('is-entering', down ? 'down' : 'up');
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      prev.classList.remove('is-leaving');
      next.classList.remove('is-entering', 'down', 'up');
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
      if (e.ctrlKey || !e.deltaY) return; // pinch-zoom, sideways scroll
      const dir = Math.sign(e.deltaY);
      const now = performance.now();
      if (now - lastWheel > QUIET_MS) wheel = 0;
      lastWheel = now;
      if (!busy && canScroll(dir)) {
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
      wheel += e.deltaY;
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
    if (dir) {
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

  // Swipes on touch screens wide enough for the deck (tablets).
  // A page that can still scroll scrolls; the swipe turns it only when it started at that edge.
  let touchY = 0;
  let edge = { down: false, up: false };
  addEventListener('touchstart', (e) => {
    touchY = e.touches[0].clientY;
    edge = { down: !canScroll(1), up: !canScroll(-1) };
  });
  addEventListener('touchend', (e) => {
    const dy = touchY - e.changedTouches[0].clientY;
    if (dy > 50 && edge.down) go(index + 1);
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
  });

  const fromHash = () => Math.max(0, pages.findIndex((p) => `#${p.id}` === location.hash));
  addEventListener('hashchange', () => go(fromHash()));
  go(fromHash());
}
