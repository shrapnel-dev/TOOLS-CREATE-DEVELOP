import { mountTextTool } from '../core/tool-ui.js';

export function run({ text, shift = 3, mode = 'encode' }) {
  if (!text) throw new Error('أدخل نصاً لاتينياً أولاً.');
  const n = Number(shift);
  if (!Number.isFinite(n)) throw new Error('الإزاحة يجب أن تكون رقماً.');
  const effective = mode === 'decode' ? -n : n;
  return text.replace(/[a-z]/gi, (char) => {
    const base = char <= 'Z' ? 65 : 97;
    return String.fromCharCode(((char.charCodeAt(0) - base + effective % 26 + 26) % 26) + base);
  });
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'caesar-cipher', run, inputDir: 'ltr',
      fields: [
        { type: 'input', id: 'shift', label: 'الإزاحة', inputType: 'number', value: 3, min: -25, max: 25 },
        {
          type: 'select', id: 'mode', label: 'العملية', value: 'encode',
          options: [{ value: 'encode', label: 'تشفير' }, { value: 'decode', label: 'فك تشفير' }],
        },
      ],
    });
  },
};
