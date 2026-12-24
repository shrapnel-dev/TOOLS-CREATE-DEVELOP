import { mountTextTool } from '../core/tool-ui.js';

export function run({ text = '', start = 32, end = 126 }) {
  const from = Number(start);
  const to = Number(end);
  if (!Number.isInteger(from) || !Number.isInteger(to) || from < 0 || to > 0x10FFFF || from > to) {
    throw new Error('نطاق غير صالح. استخدم قيماً بين 0 و 1114111.');
  }
  const query = String(text || '').toLowerCase();
  const rows = [];
  for (let code = from; code <= to; code++) {
    const char = String.fromCodePoint(code);
    const label = code >= 32 && code <= 126 ? char : '(تحكم)';
    if (query && !label.toLowerCase().includes(query) && !String(code).includes(query)) continue;
    rows.push(`${code.toString().padStart(4)} | ${label} | 0x${code.toString(16).toUpperCase().padStart(4, '0')} | U+${code.toString(16).toUpperCase().padStart(4, '0')}`);
    if (rows.length >= 500) break;
  }
  return { text: rows.join('\n') || 'لا نتائج', count: rows.length };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'ascii-table', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'اعرض',
      textLabel: 'بحث (اختياري)', swapFrom: false,
      fields: [
        { type: 'input', id: 'start', label: 'من كود', inputType: 'number', value: 32 },
        { type: 'input', id: 'end', label: 'إلى كود', inputType: 'number', value: 126 },
      ],
    });
  },
};
