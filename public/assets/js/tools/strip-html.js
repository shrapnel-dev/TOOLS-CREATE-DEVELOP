import { mountTextTool } from '../core/tool-ui.js';

const ENTITIES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };

export function run({ text }) {
  if (!text) throw new Error('أدخل كود HTML أولاً.');
  let result = text
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]*>/g, '');
  result = result.replace(/&(?:amp|lt|gt|quot|#39|nbsp);/g, (m) => ENTITIES[m] ?? m);
  return result.trim();
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'strip-html', run, inputDir: 'ltr', outputLabel: 'النص الخام' });
  },
};
