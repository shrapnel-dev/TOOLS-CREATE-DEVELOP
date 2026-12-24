import { mountTextTool } from '../core/tool-ui.js';

export function run({ principal, annualRate, months }) {
  const p = Number(principal);
  const r = Number(annualRate) / 100 / 12;
  const n = Number(months);
  if (![p, r, n].every((x) => Number.isFinite(x)) || p <= 0 || n <= 0 || n > 1200 || r < 0 || r > 1) {
    throw new Error('المدخلات غير صالحة (المبلغ>0، المدة 1-1200 شهر، النسبة 0-100%).');
  }
  const payment = r === 0 ? p / n : p * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
  let balance = p;
  const schedule = [];
  let totalInterest = 0;
  for (let i = 1; i <= n; i++) {
    const interest = balance * r;
    const principalPaid = payment - interest;
    balance = Math.max(0, balance - principalPaid);
    totalInterest += interest;
    if (i <= 12 || i === n) schedule.push({ month: i, payment: Math.round(payment * 100) / 100, interest: Math.round(interest * 100) / 100, balance: Math.round(balance * 100) / 100 });
  }
  return {
    text: `القسط الشهري: ${payment.toFixed(2)}\nإجمالي الفوائد: ${totalInterest.toFixed(2)}\nإجمالي السداد: ${(payment * n).toFixed(2)}`,
    payment: Math.round(payment * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    schedule,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'loan-calculator', run, actionLabel: 'احسب', swapFrom: false,
      textLabel: 'مبلغ القرض',
      fields: [
        { type: 'input', id: 'annualRate', label: 'الفائدة السنوية %' },
        { type: 'input', id: 'months', label: 'المدة بالشهور' },
      ],
    });
  },
};
