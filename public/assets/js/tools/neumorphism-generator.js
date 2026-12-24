import { mountTextTool } from '../core/tool-ui.js';
import { parseColor, rgbToHex, rgbToHsl, hslToRgb } from '../core/color.js';

export function run({ surface = '#E0E5EC', distance = 8, blur = 16 }) {
  const rgb = parseColor(surface);
  if (!rgb) throw new Error('لون السطح غير صالح (HEX).');
  const d = Number(distance);
  const b = Number(blur);
  if (![d, b].every((n) => Number.isFinite(n) && n >= 0)) throw new Error('المسافة/التمويه غير صالحين.');
  const hsl = rgbToHsl(rgb);
  const light = rgbToHex(hslToRgb({ h: hsl.h, s: hsl.s, l: Math.min(100, hsl.l + 8) }));
  const dark = rgbToHex(hslToRgb({ h: hsl.h, s: hsl.s, l: Math.max(0, hsl.l - 12) }));
  const css = `.neumorph {\n  background: ${rgbToHex(rgb)};\n  box-shadow: ${-d}px ${-d}px ${b}px ${light}, ${d}px ${d}px ${b}px ${dark};\n  border-radius: 16px;\n}`;
  return { text: css, css };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'neumorphism-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'لون السطح',
      fields: [
        { type: 'input', id: 'distance', label: 'المسافة', inputType: 'number', value: 8 },
        { type: 'input', id: 'blur', label: 'التمويه', inputType: 'number', value: 16 },
      ],
    });
  },
};
