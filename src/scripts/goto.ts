// The quick go-to demo: the same short references the app understands. It types sample
// references on its own, once through, unless the visitor focuses the field and takes over.
// Suggestions come from the app's own go-to engine (wasm), linked from the web demo submodule in package.json.

/** What the demo types, in order: verses, a chapter, and a bare prefix that matches several books. */
const SAMPLES = {
  en: ['john 3 16', 'ps 23', 'gen 1 1', 'rom 8 28', 'jo'],
  fr: ['jean 3 16', 'ps 23', 'gn 1 1', 'rm 8 28', 'jo'],
};

type Match = { book_name: string; chapter: number; verse: number };
type Engine = { find(query: string, lang: string, limit: number): Match[] };

// One engine for every demo on the page, with both languages loaded.
let engine: Promise<Engine> | undefined;
function loadEngine(): Promise<Engine> {
  engine ??= import('bible-quick-go-to-wasm').then(async (m) => {
    await m.default();
    const q = new m.QuickGoTo();
    q.setLanguage('en', m.en());
    q.setLanguage('fr', m.fr());
    return q as unknown as Engine;
  });
  return engine;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function startGoto(root: HTMLElement) {
  const input = root.querySelector('input')!;
  const list = root.querySelector('ul')!;
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const lang = (root.dataset.lang as 'en' | 'fr') ?? 'en';
  const msg = JSON.parse(root.dataset.msg!) as { hint: string; noMatch: string; opens: string };
  let find: Engine['find'] | undefined;

  function render() {
    const q = input.value;
    list.replaceChildren();
    // Until the engine has loaded (or if it failed), the field just shows the hint.
    if (!q.trim() || !find) {
      status.textContent = msg.hint;
      return;
    }
    const found = find(q, lang, 4);
    if (!found.length) {
      status.textContent = msg.noMatch;
      return;
    }
    for (const [i, s] of found.entries()) {
      const li = document.createElement('li');
      li.textContent = `${s.book_name} ${s.chapter}:${s.verse}`;
      if (i === 0) li.className = 'best';
      list.append(li);
    }
    status.textContent = msg.opens;
  }
  input.addEventListener('input', render);
  render();
  loadEngine().then(
    (e) => {
      find = (q, l, n) => e.find(q, l, n);
      render();
    },
    (err) => console.warn('quick go-to engine failed to load', err),
  );

  const samples = SAMPLES[lang];
  // Screen readers hear the visitor's own typing, not every letter of the demo.
  list.setAttribute('aria-live', 'off');
  let stopped = false;
  input.addEventListener(
    'focus',
    () => {
      stopped = true;
      list.setAttribute('aria-live', 'polite');
      input.value = '';
      render();
    },
    { once: true },
  );

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    input.value = samples[0];
    render();
    return;
  }

  // Types only while it can be seen: the active deck page, or in view when the page scrolls.
  const page = root.closest<HTMLElement>('[data-page]');
  let inView = false;
  new IntersectionObserver(([e]) => (inView = e.isIntersecting)).observe(root);
  const live = () =>
    document.documentElement.classList.contains('deck-on') ? !!page?.classList.contains('is-active') : inView;
  async function ready() {
    while (!stopped && !live()) await sleep(250);
    return !stopped;
  }
  async function type(text: string) {
    if (!(await ready())) return false;
    input.value = text;
    render();
    return true;
  }

  // One run through the samples, then it rests on the first (WCAG 2.2.2: no endless motion).
  (async () => {
    for (const q of samples) {
      for (let n = 1; n <= q.length; n++) {
        if (!(await type(q.slice(0, n)))) return;
        await sleep(80 + Math.random() * 70);
      }
      await sleep(1900);
      for (let n = q.length - 1; n >= 0; n--) {
        if (!(await type(q.slice(0, n)))) return;
        await sleep(30);
      }
      await sleep(450);
    }
    for (let n = 1; n <= samples[0].length; n++) {
      if (!(await type(samples[0].slice(0, n)))) return;
      await sleep(80 + Math.random() * 70);
    }
  })();
}
