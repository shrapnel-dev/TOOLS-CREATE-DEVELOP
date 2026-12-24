import { mountTextTool } from '../core/tool-ui.js';
import { parseColor, rgbToHex } from '../core/color.js';

export function run({ direction = 'up', size = 50, color = '#000000' }) {
  const parsed = parseColor(color);
  if (!parsed) throw new Error('اللون غير صالح.');
  const s = Number(size);
  if (!Number.isFinite(s) || s <= 0 || s > 500) throw new Error('الحجم يجب أن يكون بين 1 و 500px.');
  const hex = rgbToHex(parsed);
  const borders = {
    up: `border-left: ${s}px solid transparent; border-right: ${s}px solid transparent; border-bottom: ${s}px solid ${hex};`,
    down: `border-left: ${s}px solid transparent; border-right: ${s}px solid transparent; border-top: ${s}px solid ${hex};`,
    left: `border-top: ${s}px solid transparent; border-bottom: ${s}px solid transparent; border-right: ${s}px solid ${hex};`,
    right: `border-top: ${s}px solid transparent; border-bottom: ${s}px solid transparent; border-left: ${s}px solid ${hex};`,
  }[direction];
  if (!borders) throw new Error('اتجاه غير مدعوم.');
  const css = `width: 0; height: 0; ${borders}`;
  return { text: css, css };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'css-triangle', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'الحجم (px)',
      fields: [
        {
          type: 'select', id: 'direction', label: 'الاتجاه', value: 'up',
          options: ['up', 'down', 'left', 'right'].map((v) => ({ value: v, label: v })),
        },
        { type: 'input', id: 'size', label: 'الحجم', inputType: 'number', value: 50 },
        { type: 'input', id: 'color', label: 'اللون', value: '#000000' },
      ],
    });
  },
};
