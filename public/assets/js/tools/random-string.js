import { mountTextTool } from '../core/tool-ui.js';
import { secureRandomInt } from '../core/random.js';

const SETS = {
  all: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
  alpha: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
  numeric: '0123456789',
  hex: '0123456789abcdef',
};
const AMBIGUOUS = new Set(['0', 'O', 'o', 'l', '1', 'I', '|']);

export function run({ length = 16, set = 'all', avoidAmbiguous = false }) {
  const size = Number(length);
  if (!Number.isInteger(size) || size < 1 || size > 1024) throw new Error('الطول يجب أن يكون بين 1 و 1024.');
  let chars = SETS[set];
  if (!chars) throw new Error('مجموعة المحارف غير معروفة.');
  if (avoidAmbiguous) chars = [...chars].filter((c) => !AMBIGUOUS.has(c)).join('');
  const result = Array.from({ length: size }, () => chars[secureRandomInt(chars.length)]).join('');
  return { text: result, valid: result.length === size };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'random-string', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'الطول (1-1024)',
      fields: [
        { type: 'input', id: 'length', label: 'الطول', inputType: 'number', value: 16, min: 1, max: 1024 },
        {
          type: 'select', id: 'set', label: 'مجموعة المحارف', value: 'all',
          options: [
            { value: 'all', label: 'الكل' }, { value: 'alpha', label: 'حروف' },
            { value: 'numeric', label: 'أرقام' }, { value: 'hex', label: 'Hex' },
          ],
        },
        { type: 'checkbox', id: 'avoidAmbiguous', label: 'بلا محارف ملتبسة' },
      ],
    });
  },
};
