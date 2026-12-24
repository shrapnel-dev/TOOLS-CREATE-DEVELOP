import { mountTextTool } from '../core/tool-ui.js';

const DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function run({ text, from = 10, to = 2 }) {
  if (!text || !text.trim()) throw new Error('أدخل العدد أولاً.');
  const fromBase = Number(from);
  const toBase = Number(to);
  if (fromBase < 2 || fromBase > 36 || toBase < 2 || toBase > 36) throw new Error('الأساس يجب أن يكون بين 2 و 36.');
  const clean = text.trim().toUpperCase();
  let value = 0;
  for (const char of clean) {
    const digit = DIGITS.indexOf(char);
    if (digit === -1 || digit >= fromBase) throw new Error(`الرقم "${char}" غير صالح للأساس ${fromBase}.`);
    value = value * fromBase + digit;
    if (!Number.isSafeInteger(value)) throw new Error('العدد كبير على التمثيل الدقيق.');
  }
  if (value === 0) return { text: '0', value: 0 };
  let result = '';
  let remaining = value;
  while (remaining > 0) {
    result = DIGITS[remaining % toBase] + result;
    remaining = Math.floor(remaining / toBase);
  }
  return { text: result, value };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'base-converter', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'حوّل', swapFrom: false,
      textLabel: 'العدد',
      fields: [
        { type: 'input', id: 'from', label: 'الأساس المصدر', inputType: 'number', value: 10, min: 2, max: 36 },
        { type: 'input', id: 'to', label: 'الأساس الهدف', inputType: 'number', value: 2, min: 2, max: 36 },
      ],
    });
  },
};
