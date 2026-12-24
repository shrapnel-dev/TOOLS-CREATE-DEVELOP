import { mountTextTool } from '../core/tool-ui.js';

const TO_MPS = { kph: 1 / 3.6, mps: 1, mph: 0.44704, knot: 0.514444 };

export function run({ value, from = 'kph', to = 'mps' }) {
  const v = Number(value);
  if (!Number.isFinite(v)) throw new Error('أدخل قيمة رقمية.');
  if (!TO_MPS[from] || !TO_MPS[to]) throw new Error('وحدة غير مدعومة.');
  const result = (v * TO_MPS[from]) / TO_MPS[to];
  return { text: `${v} ${from} = ${result} ${to}`, result: Math.round(result * 1e6) / 1e6 };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'speed-converter', run, actionLabel: 'حوّل', swapFrom: false,
      textLabel: 'القيمة',
      fields: [
        {
          type: 'select', id: 'from', label: 'من', value: 'kph',
          options: Object.keys(TO_MPS).map((u) => ({ value: u, label: u })),
        },
        {
          type: 'select', id: 'to', label: 'إلى', value: 'mps',
          options: Object.keys(TO_MPS).map((u) => ({ value: u, label: u })),
        },
      ],
    });
  },
};
