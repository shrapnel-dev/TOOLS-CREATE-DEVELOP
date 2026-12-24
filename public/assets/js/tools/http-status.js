import { mountTextTool } from '../core/tool-ui.js';
import codes from '../data/http-status.js';

export function run({ text = '' }) {
  const q = String(text || '').trim().toLowerCase();
  const results = codes.filter((c) => {
    if (!q) return true;
    return String(c.code) === q || c.name.toLowerCase().includes(q)
      || c.ar.includes(q) || c.en.some((e) => e.includes(q));
  });
  return {
    text: results.map((c) => `${c.code} ${c.name} — ${c.ar}`).join('\n') || 'لا نتائج',
    count: results.length,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'http-status', run, actionLabel: 'ابحث', swapFrom: false,
      textLabel: 'بحث برقم أو كلمة (اتركه فارغاً لعرض الكل)',
    });
  },
};
