import { mountTextTool } from '../core/tool-ui.js';

function gregorianToHijri(date) {
  const formatter = new Intl.DateTimeFormat('en-u-ca-islamic', { year: 'numeric', month: 'numeric', day: 'numeric', timeZone: 'UTC' });
  const parts = Object.fromEntries(formatter.formatToParts(date).map((p) => [p.type, p.value]));
  return { year: Number(parts.year), month: Number(parts.month), day: Number(parts.day) };
}

function islamicToJdn(year, month, day) {
  return day + Math.ceil(29.5 * (month - 1)) + (year - 1) * 354 + Math.floor((3 + 11 * year) / 30) + 1948439;
}

function jdnToGregorian(jdn) {
  let a = jdn + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  a = a - Math.floor(146097 * b / 4);
  const c = Math.floor((4 * a + 3) / 1461);
  a = a - Math.floor(1461 * c / 4);
  const m = Math.floor((5 * a + 2) / 153);
  const day = a - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = 100 * b + c - 4800 + Math.floor(m / 10);
  return { year, month, day };
}

export function run({ text, direction = 'g-to-h' }) {
  if (!text || !text.trim()) throw new Error('أدخل التاريخ أولاً.');
  if (direction === 'g-to-h') {
    const date = new Date(text + 'T00:00:00Z');
    if (isNaN(date.getTime())) throw new Error('التاريخ الميلادي غير صالح (YYYY-MM-DD).');
    const h = gregorianToHijri(date);
    return {
      text: `الهجري (أم القرى): ${h.year}/${h.month}/${h.day}`,
      hijri: h,
      note: 'التقويم الهجري يعتمد على تقويم أم القرى؛ قد يختلف بيوم عن الرؤية المحلية.',
    };
  }
  const match = /^(\d{1,4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(text.trim());
  if (!match) throw new Error('التاريخ الهجري غير صالح. استخدم YYYY-MM-DD.');
  const target = { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) };
  if (target.month < 1 || target.month > 12 || target.day < 1 || target.day > 30) throw new Error('شهر/يوم هجري خارج المدى.');
  const estimate = islamicToJdn(target.year, target.month, target.day);
  for (let offset = -15; offset <= 15; offset++) {
    const greg = jdnToGregorian(estimate + offset);
    const candidate = new Date(Date.UTC(greg.year, greg.month - 1, greg.day));
    const h = gregorianToHijri(candidate);
    if (h.year === target.year && h.month === target.month && h.day === target.day) {
      return {
        text: `الميلادي (أم القرى): ${greg.year}-${String(greg.month).padStart(2, '0')}-${String(greg.day).padStart(2, '0')}`,
        gregorian: greg,
        note: 'التحويل يعتمد على تقويم أم القرى عبر Intl.',
      };
    }
  }
  throw new Error('تعذر التحويل بدقة؛ جرّب تاريخاً هجرياً آخر.');
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'hijri-gregorian', run, actionLabel: 'حوّل', swapFrom: false,
      textLabel: 'التاريخ',
      fields: [{
        type: 'select', id: 'direction', label: 'الاتجاه', value: 'g-to-h',
        options: [{ value: 'g-to-h', label: 'ميلادي → هجري' }, { value: 'h-to-g', label: 'هجري → ميلادي' }],
      }],
    });
  },
};
