import { mountTextTool } from '../core/tool-ui.js';

function bytesToBinary(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return binary;
}

export function run({ text, mode = 'encode' }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  try {
    if (mode === 'encode') {
      return btoa(bytesToBinary(new TextEncoder().encode(text)));
    }
    const binary = atob(text.replace(/\s/g, ''));
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch (e) {
    throw new Error(mode === 'encode'
      ? 'تعذر ترميز النص.'
      : 'النص المدخل غير صالح كـBase64 أو ليس UTF-8 صحيحاً. تحقق ثم أعد المحاولة.');
  }
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'base64', run, inputDir: 'ltr', outputDir: 'ltr',
      fields: [{
        type: 'select', id: 'mode', label: 'العملية', value: 'encode',
        options: [{ value: 'encode', label: 'ترميز إلى Base64' }, { value: 'decode', label: 'فك من Base64' }],
      }],
    });
  },
};
