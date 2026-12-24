import { mountTextTool } from '../core/tool-ui.js';

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل كود JavaScript أولاً.');
  const minified = text
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .join('\n');
  return {
    text: minified,
    originalSize: text.length,
    newSize: minified.length,
    savedPercent: text.length ? Math.round((1 - minified.length / text.length) * 100) : 0,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'js-minify', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'صغّر',
    });
  },
};
