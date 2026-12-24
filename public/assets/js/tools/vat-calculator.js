import { mountTextTool } from '../core/tool-ui.js';

export function run({ amount, rate = 15, direction = 'add' }) {
  const value = Number(amount);
  const r = Number(rate);
  if (!Number.isFinite(value) || !Number.isFinite(r) || value < 0 || r < 0 || r > 100) throw new Error('المبلغ أو النسبة غير صالحين.');
  if (direction === 'add') {
    const tax = value * r / 100;
    const total = value + tax;
    return { text: `الصافي: ${value.toFixed(2)}\nالضريبة (${r}%): ${tax.toFixed(2)}\nالإجمالي: ${total.toFixed(2)}`, net: value, tax: Math.round(tax * 100) / 100, total: Math.round(total * 100) / 100 };
  }
  const net = value / (1 + r / 100);
  const tax = value - net;
  return { text: `الإجمالي (شامل الضريبة): ${value.toFixed(2)}\nالصافي: ${net.toFixed(2)}\nالضريبة: ${tax.toFixed(2)}`, net: Math.round(net * 100) / 100, tax: Math.round(tax * 100) / 100, total: value };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'vat-calculator', run, actionLabel: 'احسب', swapFrom: false,
      textLabel: 'المبلغ',
      fields: [
        { type: 'input', id: 'rate', label: 'نسبة الضريبة %', value: 15 },
        {
          type: 'select', id: 'direction', label: 'الاتجاه', value: 'add',
          options: [{ value: 'add', label: 'إضافة ضريبة' }, { value: 'extract', label: 'استخراج ضريبة من الإجمالي' }],
        },
      ],
    });
  },
};
