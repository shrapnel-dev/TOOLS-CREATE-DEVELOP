import { mountTextTool } from '../core/tool-ui.js';

const UNITS = ['B', 'KB', 'MB', 'GB', 'TB'];

export function run({ value, from = 'MB', to = 'GB', base = 1000 }) {
  const v = Number(value);
  const b = Number(base);
  if (!Number.isFinite(v)) throw new Error('أدخل قيمة رقمية.');
  if (![1000, 1024].includes(b)) throw new Error('الأساس يجب أن يكون 1000 أو 1024.');
  const fromIndex = UNITS.indexOf(from);
  const toIndex = UNITS.indexOf(to);
  if (fromIndex === -1 || toIndex === -1) throw new Error('وحدة غير مدعومة.');
  const bytes = v * Math.pow(b, fromIndex);
  const result = bytes / Math.pow(b, toIndex);
  return { text: `${v} ${from} = ${result} ${to} (أساس ${b})`, result: Math.round(result * 1e6) / 1e6 };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'data-converter', run, actionLabel: 'حوّل', swapFrom: false,
      textLabel: 'القيمة',
      fields: [
        {
          type: 'select', id: 'from', label: 'من', value: 'MB',
          options: UNITS.map((u) => ({ value: u, label: u })),
        },
        {
          type: 'select', id: 'to', label: 'إلى', value: 'GB',
          options: UNITS.map((u) => ({ value: u, label: u })),
        },
        {
          type: 'select', id: 'base', label: 'الأساس', value: 1000,
          options: [{ value: 1000, label: '1000 (SI)' }, { value: 1024, label: '1024 (Binary)' }],
        },
      ],
    });
  },
};
