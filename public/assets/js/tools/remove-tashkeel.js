import { mountTextTool } from '../core/tool-ui.js';

export function run({ text, stripTatweel = false }) {
  if (!text) throw new Error('أدخل نصاً عربياً أولاً.');
  let result = text.replace(/[\u064B-\u0652\u0670]/g, '');
  if (stripTatweel) result = result.replace(/\u0640/g, '');
  return result;
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'remove-tashkeel', run, inputDir: 'rtl',
      fields: [{ type: 'checkbox', id: 'stripTatweel', label: 'إزالة التطويل (ـ) أيضاً' }],
    });
  },
};
