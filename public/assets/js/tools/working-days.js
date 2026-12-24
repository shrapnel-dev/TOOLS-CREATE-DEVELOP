import { mountTextTool } from '../core/tool-ui.js';

export function run({ start, end, weekend = '5,6', holidays = '' }) {
  if (!start || !end) throw new Error('أدخل تاريخي البداية والنهاية.');
  const startDate = new Date(start + 'T00:00:00Z');
  const endDate = new Date(end + 'T00:00:00Z');
  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) throw new Error('تواريخ غير صالحة.');
  if (startDate > endDate) throw new Error('تاريخ البداية بعد النهاية.');
  const weekendDays = new Set(String(weekend).split(',').map((d) => Number(d.trim())).filter((d) => d >= 0 && d <= 6));
  const holidaySet = new Set(holidays.split(',').map((h) => h.trim()).filter(Boolean));
  let count = 0;
  const cursor = new Date(startDate);
  while (cursor <= endDate) {
    const iso = cursor.toISOString().slice(0, 10);
    if (!weekendDays.has(cursor.getUTCDay()) && !holidaySet.has(iso)) count++;
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return { text: `أيام العمل: ${count}`, workingDays: count };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'working-days', run, actionLabel: 'احسب', swapFrom: false,
      textLabel: 'البداية (YYYY-MM-DD)',
      fields: [
        { type: 'input', id: 'end', label: 'النهاية (YYYY-MM-DD)' },
        { type: 'input', id: 'weekend', label: 'أيام الإجازة الأسبوعية (0=الأحد…6=السبت)', value: '5,6' },
        { type: 'input', id: 'holidays', label: 'عطل إضافية مفصولة بفاصلة' },
      ],
    });
  },
};
