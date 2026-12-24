import { mountTextTool } from '../core/tool-ui.js';

export function run({ value, direction = 'to-date', unit = 's', offsetHours = 0 }) {
  if (value === undefined || value === null || String(value).trim() === '') throw new Error('أدخل القيمة أولاً.');
  const offsetMs = Number(offsetHours || 0) * 3600000;
  if (direction === 'to-date') {
    const num = Number(value);
    if (!Number.isFinite(num)) throw new Error('الطابع الزمني يجب أن يكون رقماً.');
    const ms = unit === 'ms' ? num : num * 1000;
    const date = new Date(ms + offsetMs);
    if (isNaN(date.getTime())) throw new Error('القيمة خارج المدى الزمني المدعوم.');
    return { text: date.toISOString().replace('T', ' ').replace('Z', '') + ` (UTC${offsetMs >= 0 ? '+' : ''}${offsetHours})`, timestamp: ms };
  }
  const date = new Date(String(value).replace(' ', 'T') + (String(value).includes('Z') ? '' : 'Z'));
  if (isNaN(date.getTime())) throw new Error('التاريخ غير صالح. استخدم صيغة ISO مثل 2024-01-01 10:00.');
  const seconds = Math.floor((date.getTime() - offsetMs) / 1000);
  return { text: `ثوانٍ: ${seconds}\nمللي ثانية: ${seconds * 1000}`, seconds };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'timestamp-converter', run, inputDir: 'ltr', outputDir: 'ltr',
      fields: [
        {
          type: 'select', id: 'direction', label: 'الاتجاه', value: 'to-date',
          options: [{ value: 'to-date', label: 'طابع → تاريخ' }, { value: 'to-timestamp', label: 'تاريخ → طابع' }],
        },
        {
          type: 'select', id: 'unit', label: 'وحدة الطابع', value: 's',
          options: [{ value: 's', label: 'ثوانٍ' }, { value: 'ms', label: 'مللي ثانية' }],
        },
        { type: 'input', id: 'offsetHours', label: 'إزاحة المنطقة (ساعات من UTC)', inputType: 'number', value: 0 },
      ],
    });
  },
};
