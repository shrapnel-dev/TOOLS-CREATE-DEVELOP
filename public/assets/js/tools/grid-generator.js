import { mountTextTool } from '../core/tool-ui.js';

export function run({ columns = 3, rows = 2, gap = 16 }) {
  const c = Number(columns);
  const r = Number(rows);
  const g = Number(gap);
  if (!Number.isInteger(c) || c < 1 || c > 24 || !Number.isInteger(r) || r < 1 || r > 24) throw new Error('الأعمدة/الصفوف يجب أن تكون بين 1 و 24.');
  if (!Number.isFinite(g) || g < 0) throw new Error('الفراغ غير صالح.');
  const css = `display: grid;\ngrid-template-columns: repeat(${c}, 1fr);\ngrid-template-rows: repeat(${r}, auto);\ngap: ${g}px;`;
  return { text: css, css };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'grid-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'الأعمدة',
      fields: [
        { type: 'input', id: 'rows', label: 'الصفوف', inputType: 'number', value: 2 },
        { type: 'input', id: 'gap', label: 'الفراغ (px)', inputType: 'number', value: 16 },
      ],
    });
  },
};
