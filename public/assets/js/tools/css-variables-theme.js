import { mountTextTool } from '../core/tool-ui.js';
import { parseColor, rgbToHex, rgbToHsl, hslToRgb } from '../core/color.js';

function shift(hex, lightDelta) {
  const rgb = parseColor(hex);
  if (!rgb) return hex;
  const hsl = rgbToHsl(rgb);
  return rgbToHex(hslToRgb({ h: hsl.h, s: hsl.s, l: Math.max(0, Math.min(100, hsl.l + lightDelta)) }));
}

export function run({ primary = '#0E7C66', accent = '#D97706', bg = '#F7F8FA' }) {
  for (const [name, value] of Object.entries({ primary, accent, bg })) {
    if (!parseColor(value)) throw new Error(`اللون ${name} غير صالح (HEX).`);
  }
  const css = `:root {\n  --color-primary: ${rgbToHex(parseColor(primary))};\n  --color-primary-strong: ${shift(primary, -10)};\n  --color-primary-soft: ${shift(primary, 85)};\n  --color-accent: ${rgbToHex(parseColor(accent))};\n  --color-bg: ${rgbToHex(parseColor(bg))};\n  --color-surface: #FFFFFF;\n  --color-text: #15181D;\n}\n\n[data-theme="dark"] {\n  --color-primary: ${shift(primary, 25)};\n  --color-primary-strong: ${shift(primary, 35)};\n  --color-primary-soft: ${shift(primary, -55)};\n  --color-accent: ${shift(accent, 20)};\n  --color-bg: #12151A;\n  --color-surface: #1B1F26;\n  --color-text: #E7EAEE;\n}`;
  return { text: css, css, valid: css.includes(':root') && css.includes('[data-theme="dark"]') };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'css-variables-theme', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'اللون الأساسي',
      fields: [
        { type: 'input', id: 'accent', label: 'لون التمييز', value: '#D97706' },
        { type: 'input', id: 'bg', label: 'الخلفية الفاتحة', value: '#F7F8FA' },
      ],
    });
  },
};
