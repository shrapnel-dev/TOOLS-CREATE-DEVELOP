import { mountTextTool } from '../core/tool-ui.js';

export function run({ text, prefix = '', suffix = '', skipEmpty = true }) {
  if (!text) throw new Error('أدخل قائمة أسطر أولاً.');
  const lines = text.split(/\r?\n/).map((line) => {
    if (skipEmpty && line.trim() === '') return '';
    return prefix + line + suffix;
  });
  return lines.join('\n');
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'prefix-suffix', run,
      fields: [
        { type: 'input', id: 'prefix', label: 'البادئة' },
        { type: 'input', id: 'suffix', label: 'اللاحقة' },
        { type: 'checkbox', id: 'skipEmpty', label: 'تخطي الأسطر الفارغة' },
      ],
    });
  },
};
