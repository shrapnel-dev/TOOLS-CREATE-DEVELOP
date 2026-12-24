import { mountFileTool } from '../core/file-ui.js';

export function run({ text = '' }) {
  if (!String(text).trim()) throw new Error('أدخل كود SVG أولاً.');
  if (!/<svg[\s>]/i.test(text)) throw new Error('الملف لا يحوي وسم SVG صالحاً.');
  const original = new TextEncoder().encode(text).length;
  const optimized = text
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<metadata\b[\s\S]*?<\/metadata>/gi, '')
    .replace(/<sodipodi:namedview\b[\s\S]*?\/>/gi, '')
    .replace(/\s+(?:inkscape|sodipodi|data-name):[\w-]+\s*=\s*("[^"]*"|'[^']*')/gi, '')
    .replace(/>\s+</g, '><')
    .replace(/\s{2,}/g, ' ')
    .trim();
  const saved = original - new TextEncoder().encode(optimized).length;
  return { text: optimized, originalSize: original, optimizedSize: new TextEncoder().encode(optimized).length, saved };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'svg-optimizer', accept: '.svg,image/svg+xml', maxSize: 5 * 1024 * 1024,
      fileLabel: 'ملف SVG', run: async ({ file }) => run({ text: await file.text() }),
    });
  },
};
