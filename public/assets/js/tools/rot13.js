import { mountTextTool } from '../core/tool-ui.js';

export function run({ text }) {
  if (!text) throw new Error('أدخل نصاً لاتينياً أولاً.');
  return text.replace(/[a-z]/gi, (char) => {
    const base = char <= 'Z' ? 65 : 97;
    return String.fromCharCode(((char.charCodeAt(0) - base + 13) % 26) + base);
  });
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'rot13', run, inputDir: 'ltr' });
  },
};
