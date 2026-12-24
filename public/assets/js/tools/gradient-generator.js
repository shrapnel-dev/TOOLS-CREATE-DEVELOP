import { mountTextTool } from '../core/tool-ui.js';
import { parseColor, rgbToHex } from '../core/color.js';

export function run({ a, b, angle = 90 }) {
  if (!a || !b) throw new Error('أدخل لونين.');
  const colorA = parseColor(a);
  const colorB = parseColor(b);
  if (!colorA || !colorB) throw new Error('أحد اللونين غير صالح.');
  const deg = Number(angle);
  if (!Number.isFinite(deg) || deg < 0 || deg > 360) throw new Error('الزاوية يجب أن تكون بين 0 و 360.');
  const css = `linear-gradient(${deg}deg, ${rgbToHex(colorA)}, ${rgbToHex(colorB)})`;
  return { text: `background: ${css};`, css };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'gradient-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'اللون الأول',
      fields: [
        { type: 'input', id: 'b', label: 'اللون الثاني' },
        { type: 'input', id: 'angle', label: 'الزاوية', inputType: 'number', value: 90, min: 0, max: 360 },
      ],
    });
  },
};
