import { mountTextTool } from '../core/tool-ui.js';

export function run({ principal, rate, years, compounds = 1 }) {
  const p = Number(principal);
  const r = Number(rate) / 100;
  const y = Number(years);
  const c = Number(compounds);
  if (![p, r, y, c].every((x) => Number.isFinite(x)) || p <= 0 || y <= 0 || y > 100 || c < 1 || c > 12 || r < 0) {
    throw new Error('المدخلات غير صالحة.');
  }
  const future = p * Math.pow(1 + r / c, c * y);
  const table = [];
  for (let year = 1; year <= y; year++) {
    const value = p * Math.pow(1 + r / c, c * year);
    table.push({ year, value: Math.round(value * 100) / 100 });
  }
  return {
    text: `القيمة المستقبلية بعد ${y} سنة: ${future.toFixed(2)}\nالربح: ${(future - p).toFixed(2)}`,
    futureValue: Math.round(future * 100) / 100,
    table,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'compound-interest', run, actionLabel: 'احسب', swapFrom: false,
      textLabel: 'رأس المال',
      fields: [
        { type: 'input', id: 'rate', label: 'الفائدة السنوية %' },
        { type: 'input', id: 'years', label: 'السنوات' },
        { type: 'input', id: 'compounds', label: 'تكرار التركيب سنوياً', value: 1 },
      ],
    });
  },
};
