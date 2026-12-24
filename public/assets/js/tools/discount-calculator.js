import { mountTextTool } from '../core/tool-ui.js';

export function run({ price, discount1, discount2 = 0 }) {
  const p = Number(price);
  const d1 = Number(discount1);
  const d2 = Number(discount2);
  if (![p, d1, d2].every((n) => Number.isFinite(n))) throw new Error('أدخل قيماً رقمية.');
  if (p < 0 || d1 < 0 || d1 > 100 || d2 < 0 || d2 > 100) throw new Error('الأسعار والخصومات خارج المدى (0-100%).');
  const final = p * (1 - d1 / 100) * (1 - d2 / 100);
  const saved = p - final;
  return { text: `النهائي: ${final.toFixed(2)}\nالموفّر: ${saved.toFixed(2)}`, final: Math.round(final * 100) / 100, saved: Math.round(saved * 100) / 100 };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'discount-calculator', run, actionLabel: 'احسب', swapFrom: false,
      textLabel: 'السعر',
      fields: [
        { type: 'input', id: 'discount1', label: 'الخصم الأول %' },
        { type: 'input', id: 'discount2', label: 'الخصم الثاني % (اختياري)', value: 0 },
      ],
    });
  },
};
