import { mountTextTool } from '../core/tool-ui.js';

const FIELD_NAMES = ['الدقائق', 'الساعات', 'يوم الشهر', 'الشهر', 'يوم الأسبوع'];
const DOW_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

function parseField(field, min, max) {
  if (field === '*') return { kind: 'all' };
  const values = new Set();
  for (const part of field.split(',')) {
    let step = 1;
    let range = part;
    if (part.includes('/')) {
      const [r, s] = part.split('/');
      step = Number(s);
      range = r;
      if (!Number.isInteger(step) || step <= 0) return null;
    }
    let start;
    let end;
    if (range === '*') { start = min; end = max; }
    else if (range.includes('-')) {
      const [a, b] = range.split('-').map(Number);
      start = a; end = b;
    } else { start = end = Number(range); }
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < min || end > max || start > end) return null;
    for (let v = start; v <= end; v += step) values.add(v);
  }
  return { kind: 'set', values };
}

function parseExpression(expression) {
  const parts = expression.trim().split(/\s+/);
  if (parts.length !== 5) return null;
  const fields = [
    parseField(parts[0], 0, 59),
    parseField(parts[1], 0, 23),
    parseField(parts[2], 1, 31),
    parseField(parts[3], 1, 12),
    parseField(parts[4], 0, 7),
  ];
  if (fields.some((f) => f === null)) return null;
  return fields;
}

function matches(date, fields) {
  const values = [date.getUTCMinutes(), date.getUTCHours(), date.getUTCDate(), date.getUTCMonth() + 1, date.getUTCDay()];
  return fields.every((field, i) => {
    if (field.kind === 'all') return true;
    if (field.values.has(values[i])) return true;
    if (i === 4 && values[i] === 0 && field.values.has(7)) return true;
    return false;
  });
}

function describe(fields) {
  return fields.map((field, i) => {
    if (field.kind === 'all') return `${FIELD_NAMES[i]}: كل قيمة`;
    const values = [...field.values].sort((a, b) => a - b);
    if (i === 4) return `يوم الأسبوع: ${values.map((v) => DOW_AR[v % 7]).join('، ')}`;
    return `${FIELD_NAMES[i]}: ${values.join('، ')}`;
  }).join('\n');
}

export function run({ text, now }) {
  if (!text || !text.trim()) throw new Error('أدخل تعبير cron أولاً (5 حقول).');
  const fields = parseExpression(text);
  if (!fields) throw new Error('تعبير cron غير صالح. تأكد من 5 حقول بقيم ضمن المدى.');
  const start = now ? new Date(now) : new Date();
  if (isNaN(start.getTime())) throw new Error('تاريخ البداية غير صالح.');
  const next = [];
  let cursor = new Date(start.getTime());
  cursor.setUTCSeconds(0, 0);
  cursor = new Date(cursor.getTime() + 60000);
  const limit = cursor.getTime() + 400 * 24 * 3600000;
  while (next.length < 5 && cursor.getTime() < limit) {
    if (matches(cursor, fields)) next.push(cursor.toISOString());
    cursor = new Date(cursor.getTime() + 60000);
  }
  const report = `التعبير: ${text.trim()}\n${describe(fields)}\n\nالمواعيد القادمة (UTC):\n${next.join('\n') || 'لا مواعيد قريبة'}`;
  return { text: report, next };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'cron-explainer', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'اشرح',
      textLabel: 'تعبير cron (مثال: 0 9 * * 1)',
    });
  },
};
