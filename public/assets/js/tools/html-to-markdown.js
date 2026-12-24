import { mountTextTool } from '../core/tool-ui.js';

const ENTITIES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };

function decodeEntities(text) {
  return text.replace(/&(?:amp|lt|gt|quot|#39|nbsp);/g, (m) => ENTITIES[m] ?? m);
}

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل كود HTML أولاً.');
  let html = text;
  html = html.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '\n# $1\n');
  html = html.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n## $1\n');
  html = html.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '\n### $1\n');
  html = html.replace(/<(strong|b)[^>]*>([\s\S]*?)<\/\1>/gi, '**$2**');
  html = html.replace(/<(em|i)[^>]*>([\s\S]*?)<\/\1>/gi, '*$2*');
  html = html.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, '`$1`');
  html = html.replace(/<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)');
  html = html.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n');
  html = html.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, '\n> $1\n');
  html = html.replace(/<br\s*\/?>/gi, '\n');
  html = html.replace(/<(p|div)[^>]*>/gi, '\n');
  html = html.replace(/<\/(p|div|ul|ol)>/gi, '\n\n');
  html = html.replace(/<[^>]*>/g, '');
  const markdown = decodeEntities(html)
    .split('\n')
    .map((l) => l.trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return markdown;
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'html-to-markdown', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'حوّل' });
  },
};
