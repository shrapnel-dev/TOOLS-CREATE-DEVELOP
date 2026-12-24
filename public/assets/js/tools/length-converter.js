import { mountTextTool } from '../core/tool-ui.js';

const TO_METER = { m: 1, km: 1000, cm: 0.01, mm: 0.001, mile: 1609.344, foot: 0.3048, inch: 0.0254, yard: 0.9144 };

export function run({ value, from = 'm', to = 'km' }) {
  const v = Number(value);
  if (!Number.isFinite(v)) throw new Error('أدخل قيمة رقمية.');
  if (!TO_METER[from] || !TO_METER[to]) throw new Error('وحدة غير مدعومة.');
  const meters = v * TO_METER[from];
  const result = meters / TO_METER[to];
  return { text: `${v} ${from} = ${result} ${to}`, result: Math.round(result * 1e6) / 1e6 };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'length-converter', run, actionLabel: 'حوّل', swapFrom: false,
      textLabel: 'القيمة',
      fields: [
        {
          type: 'select', id: 'from', label: 'من', value: 'm',
          options: Object.keys(TO_METER).map((u) => ({ value: u, label: u })),
        },
        {
          type: 'select', id: 'to', label: 'إلى', value: 'km',
          options: Object.keys(TO_METER).map((u) => ({ value: u, label: u })),
        },
      ],
    });
  },
};
