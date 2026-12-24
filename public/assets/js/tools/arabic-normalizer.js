import { mountTextTool } from '../core/tool-ui.js';

export function run({ text }) {
  if (!text) throw new Error('أدخل نصاً عربياً أولاً.');
  return text
    .replace(/[\u064B-\u0652\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\u0640/g, '');
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'arabic-normalizer', run, inputDir: 'rtl' });
  },
};
