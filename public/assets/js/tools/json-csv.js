import { mountTextTool } from '../core/tool-ui.js';

function toCSV(rows, delimiter) {
  if (!rows.length) return '';
  const headers = Object.keys(rows[0]);
  const escape = (value) => {
    const s = value === null || value === undefined ? '' : String(value);
    return /["\n\r]/.test(s) || s.includes(delimiter) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  const lines = [headers.map(escape).join(delimiter)];
  for (const row of rows) lines.push(headers.map((h) => escape(row[h])).join(delimiter));
  return lines.join('\n');
}

function parseCSV(text, delimiter) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === delimiter) { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.length > 1 || row[0] !== '') rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  if (!rows.length) return [];
  const headers = rows[0];
  return rows.slice(1).map((r) => Object.fromEntries(headers.map((h, i) => [h, r[i] ?? ''])));
}

export function run({ text, direction = 'json-to-csv', delimiter = ',' }) {
  if (!text || !text.trim()) throw new Error('أدخل المحتوى أولاً.');
  const delim = delimiter === 'tab' ? '\t' : delimiter;
  try {
    if (direction === 'json-to-csv') {
      const data = JSON.parse(text);
      if (!Array.isArray(data) || !data.every((r) => r && typeof r === 'object' && !Array.isArray(r))) {
        throw new Error('JSON يجب أن يكون مصفوفة كائنات.');
      }
      return toCSV(data, delim);
    }
    return JSON.stringify(parseCSV(text, delim), null, 2);
  } catch (e) {
    if (e.message.includes('JSON')) throw e;
    throw new Error('تعذر التحويل. تحقق من صحة المدخلات.');
  }
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'json-csv', run, inputDir: 'ltr', outputDir: 'ltr',
      fields: [
        {
          type: 'select', id: 'direction', label: 'الاتجاه', value: 'json-to-csv',
          options: [{ value: 'json-to-csv', label: 'JSON → CSV' }, { value: 'csv-to-json', label: 'CSV → JSON' }],
        },
        {
          type: 'select', id: 'delimiter', label: 'الفاصل', value: ',',
          options: [{ value: ',', label: 'فاصلة ,' }, { value: ';', label: 'فاصلة منقوطة ;' }, { value: 'tab', label: 'Tab' }],
        },
      ],
    });
  },
};
