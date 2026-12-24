import { mountTextTool } from '../core/tool-ui.js';
import { randomBytes, bytesToHex, bytesToBase64 } from '../core/random.js';

export function run({ length = 16, format = 'hex' }) {
  const size = Number(length);
  if (!Number.isInteger(size) || size < 1 || size > 1024) throw new Error('عدد البايتات يجب أن يكون بين 1 و 1024.');
  const bytes = randomBytes(size);
  let text;
  if (format === 'base64') text = bytesToBase64(bytes);
  else if (format === 'binary') text = [...bytes].map((b) => b.toString(2).padStart(8, '0')).join(' ');
  else text = bytesToHex(bytes);
  return { text, length: size, format };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'random-bytes', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'عدد البايتات (1-1024)',
      fields: [
        { type: 'input', id: 'length', label: 'عدد البايتات', inputType: 'number', value: 16, min: 1, max: 1024 },
        {
          type: 'select', id: 'format', label: 'الصيغة', value: 'hex',
          options: [{ value: 'hex', label: 'HEX' }, { value: 'base64', label: 'Base64' }, { value: 'binary', label: 'ثنائي' }],
        },
      ],
    });
  },
};
