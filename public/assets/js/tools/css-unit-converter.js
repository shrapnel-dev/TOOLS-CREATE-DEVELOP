import { mountTextTool } from '../core/tool-ui.js';

export function run({ value, from = 'px', to = 'rem', root = 16 }) {
  const v = Number(value);
  const r = Number(root);
  if (!Number.isFinite(v)) throw new Error('أدخل قيمة رقمية.');
  if (!Number.isFinite(r) || r <= 0) throw new Error('حجم الجذر يجب أن يكون رقماً موجباً.');
  const units = ['px', 'rem', 'em', '%'];
  if (!units.includes(from) || !units.includes(to)) throw new Error('وحدة غير مدعومة.');
  const toPx = { px: v, rem: v * r, em: v * r, '%': (v / 100) * r }[from];
  const result = { px: toPx, rem: toPx / r, em: toPx / r, '%': (toPx / r) * 100 }[to];
  return { text: `${v}${from} = ${Math.round(result * 10000) / 10000}${to} (root=${r}px)`, result: Math.round(result * 10000) / 10000 };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'css-unit-converter', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'حوّل', swapFrom: false,
      textLabel: 'القيمة',
      fields: [
        {
          type: 'select', id: 'from', label: 'من', value: 'px',
          options: ['px', 'rem', 'em', '%'].map((u) => ({ value: u, label: u })),
        },
        {
          type: 'select', id: 'to', label: 'إلى', value: 'rem',
          options: ['px', 'rem', 'em', '%'].map((u) => ({ value: u, label: u })),
        },
        { type: 'input', id: 'root', label: 'حجم الجذر (px)', inputType: 'number', value: 16 },
      ],
    });
  },
};
