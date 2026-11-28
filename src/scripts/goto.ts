// The live quick go-to demo: the same short references the app understands.
import { suggest } from './books';

export function startGoto(root: HTMLElement) {
  const input = root.querySelector('input')!;
  const list = root.querySelector('ul')!;
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const lang = (root.dataset.lang as 'en' | 'fr') ?? 'en';
  const msg = JSON.parse(root.dataset.msg!) as { hint: string; noMatch: string; tooFar: string; opens: string };

  function render() {
    const q = input.value;
    list.replaceChildren();
    if (!q.trim()) {
      status.textContent = msg.hint;
      return;
    }
    const found = suggest(q, lang);
    if (!found.length) {
      status.textContent = msg.noMatch;
      return;
    }
    for (const [i, s] of found.entries()) {
      const li = document.createElement('li');
      const ref = s.chapter ? `${s.name} ${s.chapter}${s.verse ? `:${s.verse}` : ''}` : s.name;
      li.textContent = ref;
      if (i === 0) li.className = 'best';
      list.append(li);
    }
    const best = found[0];
    status.textContent =
      best.chapter && best.chapter > best.chapters
        ? msg.tooFar.replace('{book}', best.name).replace('{n}', String(best.chapters))
        : msg.opens;
  }
  input.addEventListener('input', render);
  render();
}
