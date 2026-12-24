import { mountTextTool } from '../core/tool-ui.js';
import { secureRandomInt, secureShuffle } from '../core/random.js';

const SETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  digits: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.<>?',
};
const AMBIGUOUS = new Set(['0', 'O', 'o', 'l', '1', 'I', '|']);

function pick(set) {
  return set[secureRandomInt(set.length)];
}

export function run({ length = 16, upper = true, lower = true, digits = true, symbols = true, avoidAmbiguous = false, count = 1 }) {
  const size = Number(length);
  const n = Number(count);
  if (!Number.isInteger(size) || size < 4 || size > 64) throw new Error('الطول يجب أن يكون بين 4 و 64.');
  if (!Number.isInteger(n) || n < 1 || n > 100) throw new Error('عدد التوليد يجب أن يكون بين 1 و 100.');
  const enabled = [
    lower && SETS.lower, upper && SETS.upper, digits && SETS.digits, symbols && SETS.symbols,
  ].filter(Boolean);
  if (!enabled.length) throw new Error('فعّل فئة محارف واحدة على الأقل.');
  if (size < enabled.length) throw new Error('الطول أقل من عدد الفئات المفعلة.');
  const clean = (set) => (avoidAmbiguous ? [...set].filter((c) => !AMBIGUOUS.has(c)).join('') : set);
  const sets = enabled.map(clean);
  const all = sets.join('');
  const passwords = [];
  for (let i = 0; i < n; i++) {
    const chars = sets.map(pick);
    while (chars.length < size) chars.push(pick(all));
    passwords.push(secureShuffle(chars).join(''));
  }
  const valid = passwords.every((p) => p.length === size && sets.every((set) => [...set].some((c) => p.includes(c))));
  const noAmbiguous = !avoidAmbiguous || passwords.every((p) => ![...p].some((c) => AMBIGUOUS.has(c)));
  return { text: passwords.join('\n'), passwords, count: n, valid, noAmbiguous };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'password-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'الطول (4-64)',
      fields: [
        { type: 'input', id: 'length', label: 'الطول', inputType: 'number', value: 16, min: 4, max: 64 },
        { type: 'checkbox', id: 'upper', label: 'حروف كبيرة' },
        { type: 'checkbox', id: 'lower', label: 'حروف صغيرة' },
        { type: 'checkbox', id: 'digits', label: 'أرقام' },
        { type: 'checkbox', id: 'symbols', label: 'رموز' },
        { type: 'checkbox', id: 'avoidAmbiguous', label: 'بلا محارف ملتبسة' },
        { type: 'input', id: 'count', label: 'عدد كلمات المرور', inputType: 'number', value: 1, min: 1, max: 100 },
      ],
    });
  },
};
