import { mountTextTool } from '../core/tool-ui.js';
import { secureRandomInt } from '../core/random.js';

export function run({ min = 1, max = 100, count = 5, unique = true }) {
  const lo = Number(min);
  const hi = Number(max);
  const n = Number(count);
  if (!Number.isInteger(lo) || !Number.isInteger(hi) || lo > hi) throw new Error('النطاق غير صالح.');
  if (!Number.isInteger(n) || n < 1 || n > 1000) throw new Error('العدد يجب أن يكون بين 1 و 1000.');
  const range = hi - lo + 1;
  if (unique && n > range) throw new Error('لا يمكن توليد أرقام فريدة أكثر من سعة النطاق.');
  const numbers = [];
  const used = new Set();
  while (numbers.length < n) {
    const value = lo + secureRandomInt(range);
    if (unique && used.has(value)) continue;
    used.add(value);
    numbers.push(value);
  }
  return { text: numbers.join('\n'), numbers, count: n };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'random-number', run, actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'الحد الأدنى',
      fields: [
        { type: 'input', id: 'max', label: 'الحد الأعلى', value: 100 },
        { type: 'input', id: 'count', label: 'العدد', value: 5 },
        { type: 'checkbox', id: 'unique', label: 'تفرّد الأرقام' },
      ],
    });
  },
};
