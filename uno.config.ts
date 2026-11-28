import { defineConfig, presetWind4 } from 'unocss';

// Layout only: colors, typography, borders, radii and shadows live in CSS
// (src/styles/global.css or a component's scoped <style>), so these utilities generate nothing.
const textAlign = 'left|center|right|justify|start|end';

export default defineConfig({
  presets: [presetWind4()],
  blocklist: [
    new RegExp(`^text-(?!(${textAlign})$)`),
    /^(bg|font|leading|tracking|decoration|ring|outline|shadow|rounded|border|divide|from|via|to|opacity|fill|stroke|accent|caret|placeholder)(-|$)/,
    /^(underline|overline|line-through|no-underline|italic|not-italic|uppercase|lowercase|capitalize|normal-case|antialiased|subpixel-antialiased)$/,
  ],
});
