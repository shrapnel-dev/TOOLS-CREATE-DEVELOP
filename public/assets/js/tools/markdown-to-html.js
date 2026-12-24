import { mountTextTool } from '../core/tool-ui.js';
import { renderMarkdown } from '../core/markdown.js';

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل نص Markdown أولاً.');
  return renderMarkdown(text);
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'markdown-to-html', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'حوّل',
      filename: 'shathaya-markdown.html', mime: 'text/html;charset=utf-8',
    });
  },
};
