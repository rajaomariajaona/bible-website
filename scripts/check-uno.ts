// Proves uno.config.ts keeps UnoCSS to layout: run with `pnpm check:uno`.
import { createGenerator } from 'unocss';
import config from '../uno.config.ts';

const allowed = [
  'flex', 'grid', 'gap-4', 'p-4', 'mx-auto', 'max-w-3xl', 'min-h-dvh', 'items-center',
  'justify-center', 'md:p-8', 'sm:flex-row', 'top-0', 'text-center', 'truncate',
  'whitespace-nowrap', 'ws-nowrap', 'border-collapse', 'text-wrap', 'text-balance',
];
const blocked = [
  'text-red-500', 'text-lg', 'bg-white', 'rounded-lg', 'font-bold', 'shadow', 'border',
  'underline', 'italic', 'leading-6', 'to-red-500', 'hover:bg-white', 'md:text-lg', '!font-bold',
  'c-red-500', 'color-red', 'b-1', 'rd-lg', 'fw-bold', 'lh-4', 'op-50', 'bd-red',
  '[color:red]', '[border-radius:4px]',
];

const uno = await createGenerator(config);
const emits = async (c: string) => (await uno.generate(c, { preflights: false })).css.trim() !== '';
const wrong = [
  ...(await Promise.all(allowed.map(async (c) => ((await emits(c)) ? '' : `should emit: ${c}`)))),
  ...(await Promise.all(blocked.map(async (c) => ((await emits(c)) ? `should be blocked: ${c}` : '')))),
].filter(Boolean);

if (wrong.length) {
  console.error(wrong.join('\n'));
  process.exit(1);
}
console.log(`ok: ${allowed.length} layout utilities emit, ${blocked.length} others blocked`);
