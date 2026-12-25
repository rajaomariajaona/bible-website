// Draws the images of the Google Play listing into play-store/ (not in git):
// - icon.png (512×512) and feature-graphic-<lang>.png (1024×500);
// - screenshots/<lang>/ (1080×1920): each app screenshot in the landing's 2D phone, under its title from src/i18n.
// Run: `just play-store`. Needs ImageMagick 7 (`magick`).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import en from '../src/i18n/en.ts';
import fr from '../src/i18n/fr.ts';

const SHOTS = 'src/assets/screenshots';
const SKIN = 'src/assets/mockups/phone-skin.webp';
const FONT = 'node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2';
// The app's launcher icon: this logo on this ground, at 60% of its width.
const LOGO = 'src/assets/logo-squared.svg';
const LOGO_GROUND = '#fff1f0';
const OUT = 'play-store';

// In the listing's order (Play takes 8 at most). `step` names the title, `shot` the app screenshot.
const pages = [
  { step: 'highlights', shot: 'reader', ground: 'wine', text: 'paper' },
  { step: 'goto', shot: 'goto', ground: 'peach', text: 'wine' },
  { step: 'tabs', shot: 'tabs', ground: 'terracotta', text: 'paper' },
  { step: 'parallel', shot: 'parallel', ground: 'blush', text: 'wine' },
  { step: 'search', shot: 'search', ground: 'wine', text: 'paper' },
  { step: 'library', shot: 'library', ground: 'peach', text: 'wine' },
  { step: 'daily', shot: 'daily-verse', ground: 'terracotta', text: 'paper' },
  { step: 'dark', shot: 'reader-dark', ground: 'ink', text: 'paper' },
] as const;

const css = readFileSync('src/styles/global.css', 'utf8');
const color = (token: string) => {
  const value = css.match(new RegExp(`--${token}: (#[0-9a-f]{6});`))?.[1];
  if (!value) throw new Error(`no --${token} in global.css`);
  return value;
};

// The phone runs off the bottom edge. Its screen and pill are the insets of Shot.astro, as shares of
// its box: remeasure them together if the phone changes.
const W = 820;
const H = Math.round((W * 1622) / 778);
const x = (percent: number) => Math.round((W * percent) / 100);
const y = (percent: number) => Math.round((H * percent) / 100);
const [screenW, screenH] = [x(88.69), y(95.44)];
const pill = [x(36.89), y(3.64), x(36.89 + 25.71), y(3.64 + 3.39)];

// ImageMagick wraps but leaves a lone last word: break after a pause, else at the space nearest the middle.
function twoLines(title: string) {
  if (title.length < 18) return title;
  const pause = title.search(/[.,] /) + 1;
  const spaces = [...title.matchAll(/ /g)].map((m) => m.index);
  const middle = spaces.reduce((a, b) => (Math.abs(b - title.length / 2) < Math.abs(a - title.length / 2) ? b : a));
  const at = pause || middle;
  return `${title.slice(0, at)}\n${title.slice(at + 1)}`;
}

const magick = (...args: string[]) => {
  execFileSync('magick', args);
  console.log(args.at(-1)!.replace('PNG24:', ''));
};
// Play refuses transparency.
const save = (file: string) => ['-alpha', 'off', '-strip', `PNG24:${OUT}/${file}`];
const type = (weight: number, size: number, fill: string) =>
  ['-background', 'none', '-fill', color(fill), '-font', FONT, '-weight', `${weight}`, '-pointsize', `${size}`];

/** The app screenshot `shot` in the phone, W×H on a transparent ground. */
// prettier-ignore
const phone = (shot: string) => [
  '-size', `${W}x${H}`, 'xc:none',
  // Rounded only to stay under the bezel: the skin's hole draws the visible corners.
  '(', shot, '-resize', `${screenW}x${screenH}!`,
    '(', '-size', `${screenW}x${screenH}`, 'xc:black', '-fill', 'white',
      '-draw', `roundrectangle 0,0 ${screenW - 1},${screenH - 1} 65,65`, ')',
    '-alpha', 'off', '-compose', 'CopyOpacity', '-composite', ')',
  '-compose', 'Over', '-geometry', `+${x(5.4)}+${y(2.28)}`, '-composite',
  '(', SKIN, '-resize', `${W}x${H}!`, ')', '-geometry', '+0+0', '-composite',
  '-fill', color('ink'), '-draw', `roundrectangle ${pill} 29,29`,
];
const shadow = (blur: string) => ['(', '+clone', '-background', 'black', '-shadow', blur, ')', '+swap'];

// prettier-ignore
const icon = () => magick(
  '-size', '512x512', `xc:${LOGO_GROUND}`, '(', '-background', 'none', LOGO, '-resize', '307x307', ')',
  '-gravity', 'center', '-composite', ...save('icon.png'),
);

// prettier-ignore
const featureGraphic = (lang: string, slogan: string, shot: string) => magick(
  '-size', '1024x500', `xc:${color('wine')}`,
  '-fill', color('terracotta'), '-draw', 'polygon 645,0 1024,0 1024,500 602,500',
  '(', ...phone(shot), '-resize', '290x', '-background', 'none', '-rotate', '5', '-repage', '+646+44', ')',
  ...shadow('38x16+0+14'), '-layers', 'flatten',
  '-fill', LOGO_GROUND, '-draw', 'roundrectangle 72,130 175,233 24,24',
  '(', '-background', 'none', LOGO, '-resize', '62x62', ')', '-geometry', '+93+151', '-composite',
  '(', ...type(800, 124, 'paper'), '-kerning', '-5', 'label:Bible', '-trim', '+repage', ')', '-geometry', '+210+134', '-composite',
  '(', ...type(600, 42, 'peach'), '-kerning', '-0.5', `label:${slogan}`, '-trim', '+repage', ')', '-geometry', '+73+290', '-composite',
  ...save(`feature-graphic-${lang}.png`),
);

// prettier-ignore
const screenshot = (title: string, shot: string, ground: string, text: string, file: string) => magick(
  '-size', '1080x1920', `xc:${color(ground)}`,
  '(', ...phone(shot), '-repage', `+${(1080 - W) / 2}+440`, ')',
  ...shadow('30x36+0+26'), '-layers', 'flatten',
  '(', '-size', '920x360', ...type(700, 92, text), '-kerning', '-2', '-gravity', 'center', `caption:${title}`, ')',
  '-gravity', 'north', '-geometry', '+0+50', '-composite',
  ...save(file),
);

/** Like the site: `<name>-fr.png` when there is one. */
const appShot = (name: string, lang: string) => {
  const own = `${SHOTS}/${name}-${lang}.png`;
  return existsSync(own) ? own : `${SHOTS}/${name}.png`;
};

// Not all of OUT: the video of `just play-video` is there too.
rmSync(`${OUT}/screenshots`, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
icon();
for (const { lang, steps, hero } of [en, fr]) {
  featureGraphic(lang, `${hero.title.before.trim()}\\n${hero.title.mark}`, appShot('reader', lang));
  mkdirSync(`${OUT}/screenshots/${lang}`, { recursive: true });
  for (const [i, { step, shot, ground, text }] of pages.entries()) {
    const title = twoLines(steps[step].title.replace(/\.$/, ''));
    screenshot(title, appShot(shot, lang), ground, text, `screenshots/${lang}/${i + 1}-${step}.png`);
  }
}
