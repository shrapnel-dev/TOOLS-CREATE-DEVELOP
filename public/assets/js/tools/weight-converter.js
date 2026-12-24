import { mountTextTool } from '../core/tool-ui.js';

const TO_KG = { kg: 1, g: 0.001, ton: 1000, pound: 0.45359237, oz: 0.028349523125 };

export function run({ value, from = 'kg', to = 'pound' }) {
  const v = Number(value);
  if (!Number.isFinite(v)) throw new Error('أدخل قيمة رقمية.');
  if (!TO_KG[from] || !TO_KG[to]) throw new Error('وحدة غير مدعومة.');
  const result = (v * TO_KG[from]) / TO_KG[to];
  return { text: `${v} ${from} = ${result} ${to}`, result: Math.round(result * 1e6) / 1e6 };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'weight-converter', run, actionLabel: 'حوّل', swapFrom: false,
      textLabel: 'القيمة',
      fields: [
        {
          type: 'select', id: 'from', label: 'من', value: 'kg',
          options: Object.keys(TO_KG).map((u) => ({ value: u, label: u })),
        },
        {
          type: 'select', id: 'to', label: 'إلى', value: 'pound',
          options: Object.keys(TO_KG).map((u) => ({ value: u, label: u })),
        },
      ],
    });
  },
};
