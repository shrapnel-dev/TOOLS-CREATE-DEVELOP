import { mountTextTool } from '../core/tool-ui.js';

export function run({ text, keepOrder = true }) {
  if (!text) throw new Error('أدخل قائمة أسطر أولاً.');
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const seen = new Set();
  const unique = [];
  for (const line of lines) {
    if (!seen.has(line)) {
      seen.add(line);
      unique.push(line);
    }
  }
  if (!keepOrder) unique.sort((a, b) => a.localeCompare(b, 'ar'));
  const duplicates = lines.length - unique.length;
  return {
    text: unique.join('\n'),
    unique: unique.length,
    duplicates,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'dedupe-lines', run,
      fields: [{ type: 'checkbox', id: 'keepOrder', label: 'إبقاء الترتيب الأصلي', checked: true }],
    });
  },
};
