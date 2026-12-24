import { mountTextTool } from '../core/tool-ui.js';

export function run({ text, mode = 'escape' }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  if (mode === 'escape') return JSON.stringify(text).slice(1, -1);
  try {
    return JSON.parse('"' + text + '"');
  } catch (e) {
    throw new Error('نص الهروب غير صالح. تحقق من \\uXXXX ثم أعد المحاولة.');
  }
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'json-escape', run, inputDir: 'ltr', outputDir: 'ltr',
      fields: [{
        type: 'select', id: 'mode', label: 'العملية', value: 'escape',
        options: [{ value: 'escape', label: 'هروب' }, { value: 'unescape', label: 'إلغاء هروب' }],
      }],
    });
  },
};
