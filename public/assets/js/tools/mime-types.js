import { mountTextTool } from '../core/tool-ui.js';
import types from '../data/mime-types.js';

export function run({ text = '' }) {
  const q = String(text || '').trim().toLowerCase();
  const results = types.filter((t) => !q || t.ext.includes(q) || t.type.toLowerCase().includes(q));
  return {
    text: results.map((t) => `${t.ext} → ${t.type}`).join('\n') || 'لا نتائج',
    count: results.length,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'mime-types', run, actionLabel: 'ابحث', swapFrom: false,
      textLabel: 'بحث بامتداد أو نوع (اتركه فارغاً لعرض الكل)',
    });
  },
};
