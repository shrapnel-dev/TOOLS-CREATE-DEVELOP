import { mountTextTool } from '../core/tool-ui.js';

export function run({ a, b }) {
  if (!a || !b) throw new Error('أدخل التاريخين أولاً.');
  const dateA = new Date(a + 'T00:00:00Z');
  const dateB = new Date(b + 'T00:00:00Z');
  if (isNaN(dateA.getTime()) || isNaN(dateB.getTime())) throw new Error('أحد التاريخين غير صالح (YYYY-MM-DD).');
  const days = Math.round(Math.abs(dateB - dateA) / 86400000);
  const earlier = dateA < dateB ? dateA : dateB;
  const later = dateA < dateB ? dateB : dateA;
  let months = (later.getUTCFullYear() - earlier.getUTCFullYear()) * 12 + (later.getUTCMonth() - earlier.getUTCMonth());
  if (later.getUTCDate() < earlier.getUTCDate()) months--;
  const years = Math.floor(months / 12);
  return {
    text: `الفرق: ${days} يوم\nالأسابيع: ${Math.floor(days / 7)}\nالأشهر: ${months}\nالسنوات: ${years}`,
    days, weeks: Math.floor(days / 7), months, years,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'date-difference', run, actionLabel: 'احسب', swapFrom: false,
      textLabel: 'التاريخ الأول (YYYY-MM-DD)',
      fields: [{ type: 'input', id: 'b', label: 'التاريخ الثاني (YYYY-MM-DD)' }],
    });
  },
};
