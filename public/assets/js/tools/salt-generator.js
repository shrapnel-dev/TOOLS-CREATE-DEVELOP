import { mountTextTool } from '../core/tool-ui.js';
import { randomBytes, bytesToHex, bytesToBase64 } from '../core/random.js';

export function run({ bits = 128, format = 'hex' }) {
  const b = Number(bits);
  if (!Number.isInteger(b) || b < 32 || b > 512 || b % 8 !== 0) throw new Error('البتات يجب أن تكون بين 32 و 512 ومقسمة على 8.');
  const bytes = randomBytes(b / 8);
  return { text: format === 'base64' ? bytesToBase64(bytes) : bytesToHex(bytes), bits: b, format };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'salt-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'البتات (32-512)',
      fields: [
        { type: 'input', id: 'bits', label: 'البتات', inputType: 'number', value: 128, min: 32, max: 512, step: 8 },
        {
          type: 'select', id: 'format', label: 'الصيغة', value: 'hex',
          options: [{ value: 'hex', label: 'HEX' }, { value: 'base64', label: 'Base64' }],
        },
      ],
    });
  },
};
