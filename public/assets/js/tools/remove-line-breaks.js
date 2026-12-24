import { mountTextTool } from '../core/tool-ui.js';

export function run({ text, mode = 'single' }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  if (mode === 'paragraph') {
    return text
      .split(/\r?\n\s*\r?\n/)
      .map((p) => p.split(/\r?\n/).map((l) => l.trim()).join(' '))
      .join('\n\n')
      .trim();
  }
  return text.replace(/\s+/g, ' ').trim();
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'remove-line-breaks', run,
      fields: [{
        type: 'select', id: 'mode', label: 'نمط الدمج', value: 'single',
        options: [{ value: 'single', label: 'سطر واحد' }, { value: 'paragraph', label: 'فقرات مدمجة' }],
      }],
    });
  },
};
