import { buildTool } from '../core/tool-ui.js';

export function sortKeysDeep(value) {
  if (Array.isArray(value)) return value.map(sortKeysDeep);
  if (value !== null && typeof value === 'object') {
    const sorted = {};
    for (const key of Object.keys(value).sort()) {
      sorted[key] = sortKeysDeep(value[key]);
    }
    return sorted;
  }
  return value;
}

function jsonErrorAr(error, text) {
  const match = /position (\d+)/.exec(error.message || '');
  if (match) {
    const pos = Number(match[1]);
    const before = text.slice(0, pos);
    const line = before.split('\n').length;
    const col = pos - before.lastIndexOf('\n');
    return `النص المدخل غير صالح كـJSON. تحقق من السطر ${line} والعمود ${col} ثم أعد المحاولة.`;
  }
  return 'النص المدخل غير صالح كـJSON. تحقق من الأقواس والفاصل ثم أعد المحاولة.';
}

export function run({ text, indent = 2, sortKeys = false, action = 'format' }) {
  if (!text || !text.trim()) {
    throw new Error('أدخل نص JSON أولاً.');
  }
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (error) {
    throw new Error(jsonErrorAr(error, text));
  }
  if (action === 'minify') {
    return JSON.stringify(parsed);
  }
  const value = sortKeys ? sortKeysDeep(parsed) : parsed;
  return JSON.stringify(value, null, Number(indent) === 4 ? 4 : 2);
}

export default {
  mount(root, ctx) {
    buildTool(root, ctx, {
      slug: 'json-formatter',
      primaryActionLabel: 'تنسيق',
      outputLabel: 'الناتج (JSON)',
      outputDir: 'ltr',
      swapFrom: 'json-input',
      filename: 'shathaya-json-formatted.json',
      mime: 'application/json;charset=utf-8',
      fields: [
        { type: 'textarea', id: 'json-input', label: 'نص JSON', dir: 'ltr', rows: 10 },
        {
          type: 'select', id: 'json-action', label: 'العملية',
          value: 'format',
          options: [
            { value: 'format', label: 'تنسيق' },
            { value: 'minify', label: 'تصغير' },
          ],
        },
        {
          type: 'select', id: 'json-indent', label: 'المسافة البادئة',
          value: 2,
          options: [
            { value: 2, label: 'مسافتان' },
            { value: 4, label: '4 مسافات' },
          ],
        },
        { type: 'checkbox', id: 'json-sort', label: 'ترتيب المفاتيح أبجدياً' },
      ],
      run: (values) => run({
        text: values['json-input'],
        action: values['json-action'],
        indent: values['json-indent'],
        sortKeys: values['json-sort'],
      }),
    });
  },
};
