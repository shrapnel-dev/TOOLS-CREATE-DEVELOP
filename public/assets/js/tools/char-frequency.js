import { mountTextTool } from '../core/tool-ui.js';

export function run({ text }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  const counts = new Map();
  let total = 0;
  for (const char of text) {
    if (/\s/u.test(char)) continue;
    counts.set(char, (counts.get(char) || 0) + 1);
    total++;
  }
  const entries = [...counts.entries()]
    .map(([char, count]) => ({ char, count, percent: Math.round((count / total) * 1000) / 10 }))
    .sort((a, b) => b.count - a.count || a.char.localeCompare(b.char, 'ar'));
  const table = entries.map((e) => `${e.char}: ${e.count} (${e.percent}%)`).join('\n');
  return { text: table || 'لا حروف', entries };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'char-frequency', run, actionLabel: 'احسب', outputLabel: 'تكرار الحروف' });
  },
};
