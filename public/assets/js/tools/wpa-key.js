import { mountTextTool } from '../core/tool-ui.js';
import { secureRandomInt } from '../core/random.js';

const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export function run({ length = 16 }) {
  const size = Number(length);
  if (!Number.isInteger(size) || size < 8 || size > 63) throw new Error('طول مفتاح WPA يجب أن يكون بين 8 و 63.');
  const key = Array.from({ length: size }, () => CHARSET[secureRandomInt(CHARSET.length)]).join('');
  return { text: key, key, valid: key.length === size };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'wpa-key', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'طول المفتاح (8-63)',
      fields: [{ type: 'input', id: 'length', label: 'الطول', inputType: 'number', value: 16, min: 8, max: 63 }],
    });
  },
};
