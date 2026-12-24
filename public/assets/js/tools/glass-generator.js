import { mountTextTool } from '../core/tool-ui.js';

export function run({ bg = 'rgba(255,255,255,0.1)', blur = 12, border = 'rgba(255,255,255,0.2)' }) {
  const b = Number(blur);
  if (!Number.isFinite(b) || b < 0 || b > 100) throw new Error('الضبابية يجب أن تكون بين 0 و 100px.');
  if (!/^rgba?\(/.test(bg) || !/^rgba?\(/.test(border)) throw new Error('استخدم قيم rgba() للألوان شبه الشفافة.');
  const css = `.glass {\n  background: ${bg};\n  backdrop-filter: blur(${b}px);\n  -webkit-backdrop-filter: blur(${b}px);\n  border: 1px solid ${border};\n  border-radius: 16px;\n}`;
  return { text: css, css };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'glass-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'خلفية زجاجية rgba()',
      fields: [
        { type: 'input', id: 'blur', label: 'الضبابية (px)', inputType: 'number', value: 12 },
        { type: 'input', id: 'border', label: 'حدود rgba()', value: 'rgba(255,255,255,0.2)' },
      ],
    });
  },
};
