import { mountTextTool } from '../core/tool-ui.js';
import { secureRandomInt } from '../core/random.js';

export function run({ length = 6, count = 1 }) {
  const size = Number(length);
  const n = Number(count);
  if (!Number.isInteger(size) || size < 4 || size > 12) throw new Error('طول PIN يجب أن يكون بين 4 و 12.');
  if (!Number.isInteger(n) || n < 1 || n > 100) throw new Error('العدد يجب أن يكون بين 1 و 100.');
  const pins = Array.from({ length: n }, () => Array.from({ length: size }, () => secureRandomInt(10)).join(''));
  return { text: pins.join('\n'), pins, count: n, valid: pins.every((p) => new RegExp(`^\\d{${size}}$`).test(p)) };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'pin-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'طول PIN (4-12)',
      fields: [
        { type: 'input', id: 'length', label: 'الطول', inputType: 'number', value: 6, min: 4, max: 12 },
        { type: 'input', id: 'count', label: 'العدد', inputType: 'number', value: 1, min: 1, max: 100 },
      ],
    });
  },
};
