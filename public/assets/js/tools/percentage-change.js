import { mountTextTool } from '../core/tool-ui.js';

export function run({ oldValue, newValue }) {
  const oldV = Number(oldValue);
  const newV = Number(newValue);
  if (!Number.isFinite(oldV) || !Number.isFinite(newV)) throw new Error('أدخل قيمتين رقميتين.');
  if (oldV === 0) throw new Error('القيمة القديمة لا يمكن أن تكون صفراً.');
  const change = ((newV - oldV) / oldV) * 100;
  const direction = change > 0 ? 'زيادة' : change < 0 ? 'نقصان' : 'بدون تغيير';
  return { text: `${direction}: ${Math.abs(change).toFixed(2)}%`, change: Math.round(change * 100) / 100, direction };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'percentage-change', run, actionLabel: 'احسب', swapFrom: false,
      textLabel: 'القيمة القديمة',
      fields: [{ type: 'input', id: 'newValue', label: 'القيمة الجديدة' }],
    });
  },
};
