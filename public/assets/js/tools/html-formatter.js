import { mountTextTool } from '../core/tool-ui.js';

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

export function run({ text, indent = 2 }) {
  if (!text || !text.trim()) throw new Error('أدخل كود HTML أولاً.');
  const tokens = text.match(/<[^>]*>|[^<]+/g) || [];
  const lines = [];
  let depth = 0;
  const size = Number(indent) === 4 ? 4 : 2;
  for (const token of tokens) {
    if (token.startsWith('</')) {
      depth = Math.max(0, depth - 1);
      lines.push(' '.repeat(depth * size) + token);
    } else if (token.startsWith('<')) {
      const name = /^<\s*([\w-]+)/.exec(token)?.[1]?.toLowerCase();
      const selfClosing = /\/\s*>$/.test(token) || (name && VOID.has(name)) || /^<!|^<\?/.test(token);
      lines.push(' '.repeat(depth * size) + token);
      if (!selfClosing && name && !/^<!/.test(token)) depth++;
    } else if (token.trim()) {
      lines.push(' '.repeat(depth * size) + token.trim());
    }
  }
  return lines.join('\n');
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'html-formatter', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'نسّق',
      fields: [{
        type: 'select', id: 'indent', label: 'المسافة البادئة', value: 2,
        options: [{ value: 2, label: 'مسافتان' }, { value: 4, label: '4 مسافات' }],
      }],
    });
  },
};
