import { mountTextTool } from '../core/tool-ui.js';

export function run({ text, mode = 'chars' }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  if (mode === 'words') return text.trim().split(/\s+/).reverse().join(' ');
  return [...text].reverse().join('');
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'reverse-text', run,
      fields: [{
        type: 'select', id: 'mode', label: 'نمط العكس', value: 'chars',
        options: [{ value: 'chars', label: 'حرفاً بحرف' }, { value: 'words', label: 'كلمة بكلمة' }],
      }],
    });
  },
};
