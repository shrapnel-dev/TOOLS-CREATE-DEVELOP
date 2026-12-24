import { mountTextTool } from '../core/tool-ui.js';

const ZERO_WIDTH = /[\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF]/g;

export function run({ text }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  const found = text.match(ZERO_WIDTH) || [];
  const codes = [...new Set(found.map((c) => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')))];
  return {
    text: text.replace(ZERO_WIDTH, ''),
    removed: found.length,
    codes,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'zero-width-cleaner', run, outputLabel: 'النص المنظّف + التقرير' });
  },
};
