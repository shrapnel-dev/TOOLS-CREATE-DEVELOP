import { mountTextTool } from '../core/tool-ui.js';

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل نص JSON أولاً.');
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (e) {
    throw new Error('النص المدخل غير صالح كـJSON. تحقق ثم أعد المحاولة.');
  }
  const minified = JSON.stringify(parsed);
  const saved = text.length > minified.length ? Math.round((1 - minified.length / text.length) * 100) : 0;
  return { text: minified, savedPercent: saved, originalSize: text.length, newSize: minified.length };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'json-minify', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'صغّر' });
  },
};
