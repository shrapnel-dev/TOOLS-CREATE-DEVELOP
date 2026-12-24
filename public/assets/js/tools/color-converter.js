import { mountTextTool } from '../core/tool-ui.js';
import { parseColor, rgbToHex, rgbToHsl, rgbToCmyk } from '../core/color.js';

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل لوناً بصيغة HEX أو RGB أو HSL.');
  const rgb = parseColor(text);
  if (!rgb) throw new Error('صيغة اللون غير معروفة. استخدم HEX أو rgb() أو hsl().');
  const hsl = rgbToHsl(rgb);
  const cmyk = rgbToCmyk(rgb);
  return {
    text: [
      `HEX: ${rgbToHex(rgb)}`,
      `RGB: rgb(${Math.round(rgb.r)}, ${Math.round(rgb.g)}, ${Math.round(rgb.b)})`,
      `HSL: hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
      `CMYK: cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`,
    ].join('\n'),
    hex: rgbToHex(rgb),
    rgb: { r: Math.round(rgb.r), g: Math.round(rgb.g), b: Math.round(rgb.b) },
    hsl,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'color-converter', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'حوّل', swapFrom: false, textLabel: 'اللون' });
  },
};
