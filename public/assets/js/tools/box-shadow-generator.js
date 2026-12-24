import { mountTextTool } from '../core/tool-ui.js';
import { parseColor, rgbToHex } from '../core/color.js';

export function run({ x = 4, y = 4, blur = 16, spread = 0, color = '#15181D' }) {
  const parsed = parseColor(color);
  if (!parsed) throw new Error('لون الظل غير صالح.');
  const values = [x, y, blur, spread].map(Number);
  if (values.some((v) => !Number.isFinite(v))) throw new Error('قيم الظل يجب أن تكون أرقاماً.');
  const css = `box-shadow: ${values[0]}px ${values[1]}px ${values[2]}px ${values[3]}px ${rgbToHex(parsed)};`;
  return { text: css, css };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'box-shadow-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'إزاحة X',
      fields: [
        { type: 'input', id: 'y', label: 'إزاحة Y', inputType: 'number', value: 4 },
        { type: 'input', id: 'blur', label: 'التمويه', inputType: 'number', value: 16 },
        { type: 'input', id: 'spread', label: 'الانتشار', inputType: 'number', value: 0 },
        { type: 'input', id: 'color', label: 'اللون', value: '#15181D' },
      ],
    });
  },
};
