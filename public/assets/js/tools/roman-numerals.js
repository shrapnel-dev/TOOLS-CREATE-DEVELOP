import { mountTextTool } from '../core/tool-ui.js';

const TABLE = [
  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
  [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
];

export function run({ text, direction = 'to-roman' }) {
  if (!text || !text.trim()) throw new Error('أدخل القيمة أولاً.');
  if (direction === 'to-roman') {
    const n = Number(text);
    if (!Number.isInteger(n) || n < 1 || n > 3999) throw new Error('الرقم يجب أن يكون بين 1 و 3999.');
    let result = '';
    let remaining = n;
    for (const [value, symbol] of TABLE) {
      while (remaining >= value) {
        result += symbol;
        remaining -= value;
      }
    }
    return { text: result };
  }
  const clean = text.trim().toUpperCase();
  if (!/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(clean) || clean === '') {
    throw new Error('رقم روماني غير صالح.');
  }
  const values = { M: 1000, D: 500, C: 100, L: 50, X: 10, V: 5, I: 1 };
  let total = 0;
  for (let i = 0; i < clean.length; i++) {
    const current = values[clean[i]];
    const next = values[clean[i + 1]] || 0;
    total += current < next ? -current : current;
  }
  return { text: String(total), value: total };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'roman-numerals', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'حوّل', swapFrom: false,
      textLabel: 'القيمة',
      fields: [{
        type: 'select', id: 'direction', label: 'الاتجاه', value: 'to-roman',
        options: [{ value: 'to-roman', label: 'رقم → روماني' }, { value: 'to-number', label: 'روماني → رقم' }],
      }],
    });
  },
};
