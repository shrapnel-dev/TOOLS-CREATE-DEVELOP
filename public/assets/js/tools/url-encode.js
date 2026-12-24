import { mountTextTool } from '../core/tool-ui.js';

export function run({ text, mode = 'encode' }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  try {
    return mode === 'encode' ? encodeURIComponent(text) : decodeURIComponent(text);
  } catch (e) {
    throw new Error('نص الترميز غير صالح (٪ غير مكتملة). تحقق ثم أعد المحاولة.');
  }
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'url-encode', run, inputDir: 'ltr', outputDir: 'ltr',
      fields: [{
        type: 'select', id: 'mode', label: 'العملية', value: 'encode',
        options: [{ value: 'encode', label: 'ترميز' }, { value: 'decode', label: 'فك ترميز' }],
      }],
    });
  },
};
