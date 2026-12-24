import { mountTextTool } from '../core/tool-ui.js';

export function run({ tl = 8, tr = 8, br = 8, bl = 8 }) {
  const values = [tl, tr, br, bl].map(Number);
  if (values.some((v) => !Number.isFinite(v) || v < 0 || v > 100)) throw new Error('قيم الحواف يجب أن تكون بين 0 و 100.');
  const css = `border-radius: ${values[0]}px ${values[1]}px ${values[2]}px ${values[3]}px;`;
  return { text: css, css };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'border-radius-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'الزاوية العلوية اليمنى (RTL:_start)',
      fields: [
        { type: 'input', id: 'tr', label: 'العلوية اليسرى', inputType: 'number', value: 8 },
        { type: 'input', id: 'br', label: 'السفلية اليسرى', inputType: 'number', value: 8 },
        { type: 'input', id: 'bl', label: 'السفلية اليمنى', inputType: 'number', value: 8 },
      ],
    });
  },
};
