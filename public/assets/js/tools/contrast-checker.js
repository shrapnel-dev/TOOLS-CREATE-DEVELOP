import { mountTextTool } from '../core/tool-ui.js';
import { parseColor, contrastRatio } from '../core/color.js';

export function run({ a, b }) {
  if (!a || !b) throw new Error('أدخل لونين HEX للتحقق من التباين.');
  const colorA = parseColor(a);
  const colorB = parseColor(b);
  if (!colorA || !colorB) throw new Error('أحد اللونين غير صالح (HEX).');
  const ratio = contrastRatio(colorA, colorB);
  return {
    text: `نسبة التباين: ${ratio.toFixed(2)}:1\nAA للنص العادي (4.5): ${ratio >= 4.5 ? 'ناجح ✓' : 'فاشل'}\nAAA للنص العادي (7): ${ratio >= 7 ? 'ناجح ✓' : 'فاشل'}\nAA للنص الكبير (3): ${ratio >= 3 ? 'ناجح ✓' : 'فاشل'}`,
    ratio: Math.round(ratio * 100) / 100,
    aaNormal: ratio >= 4.5,
    aaaNormal: ratio >= 7,
    aaLarge: ratio >= 3,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'contrast-checker', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'تحقق', swapFrom: false,
      textLabel: 'اللون الأول (HEX)',
      fields: [{ type: 'input', id: 'b', label: 'اللون الثاني (HEX)' }],
    });
  },
};
