import { mountTextTool } from '../core/tool-ui.js';
import { parseColor, rgbToHsl, hslToRgb, rgbToHex } from '../core/color.js';

export function run({ text, rule = 'complementary' }) {
  if (!text || !text.trim()) throw new Error('أدخل لوناً أساسياً HEX.');
  const rgb = parseColor(text);
  if (!rgb) throw new Error('اللون الأساسي غير صالح (HEX).');
  const hsl = rgbToHsl(rgb);
  const offsets = {
    complementary: [0, 180, 150, 210, 30],
    triadic: [0, 120, 240, 60, 180],
    analogous: [-40, -20, 0, 20, 40],
  }[rule];
  if (!offsets) throw new Error('قاعدة اللوحة غير معروفة.');
  const colors = offsets.map((offset) => rgbToHex(hslToRgb({ h: hsl.h + offset, s: hsl.s, l: hsl.l })));
  return { text: colors.join('\n'), colors, count: colors.length };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'palette-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'اللون الأساسي (HEX)',
      fields: [{
        type: 'select', id: 'rule', label: 'القاعدة', value: 'complementary',
        options: [
          { value: 'complementary', label: 'مكمّلة' }, { value: 'triadic', label: 'ثلاثية' }, { value: 'analogous', label: 'نظيرة' },
        ],
      }],
    });
  },
};
