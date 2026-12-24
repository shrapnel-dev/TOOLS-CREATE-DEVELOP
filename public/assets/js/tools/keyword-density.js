import { mountTextTool } from '../core/tool-ui.js';
import { STOPWORDS_AR, STOPWORDS_EN } from '../core/wordlist.js';

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل نصاً أولاً.');
  const words = text.toLowerCase().match(/[\p{L}\p{N}']+/gu) || [];
  const filtered = words.filter((w) => !STOPWORDS_AR.has(w) && !STOPWORDS_EN.has(w));
  const counts = new Map();
  for (const w of filtered) counts.set(w, (counts.get(w) || 0) + 1);
  const entries = [...counts.entries()]
    .map(([word, count]) => ({ word, count, density: filtered.length ? Math.round((count / filtered.length) * 1000) / 10 : 0 }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word, 'ar'));
  return {
    text: entries.map((e) => `${e.word}: ${e.count} (${e.density}%)`).join('\n') || 'لا كلمات بعد إزالة كلمات الوقف',
    entries,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'keyword-density', run, actionLabel: 'احسب', outputLabel: 'الكثافة' });
  },
};
