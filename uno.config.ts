import { defineConfig, presetWind4 } from 'unocss';

// Layout only: colors, typography, borders, radii and shadows live in CSS
// (src/styles/global.css or a component's scoped <style>), so these utilities generate nothing.
// `pnpm check:uno` proves it, Wind4 shorthands (c-, b-, rd-, fw-, lh-, op-) included.
const textLayout = 'left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip';
const borderLayout = 'collapse|separate|spacing';

export default defineConfig({
  presets: [presetWind4()],
  blocklist: [
    new RegExp(`^text-(?!(${textLayout})$)`),
    new RegExp(`^(border|b)(?!-(${borderLayout})(-|$))(-|$)`),
    /^(bg|font|fw|leading|lh|tracking|decoration|ring|outline|shadow|rounded|rd|bd|divide|from|via|to|opacity|op|fill|stroke|accent|caret|placeholder|c|color)(-|$)/,
    /^(underline|overline|line-through|no-underline|italic|not-italic|uppercase|lowercase|capitalize|normal-case|antialiased|subpixel-antialiased)$/,
    // Arbitrary properties ([color:red]) would bypass every rule above.
    /^\[/,
  ],
});
