import { mountTextTool } from '../core/tool-ui.js';

export function run({ text, removeEmpty = true }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  let lines = text.split(/\r?\n/).map((line) => line.trim());
  if (removeEmpty) lines = lines.filter((line) => line !== '');
  return lines.join('\n');
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'trim-lines', run,
      fields: [{ type: 'checkbox', id: 'removeEmpty', label: 'إزالة الأسطر الفارغة' }],
    });
  },
};
