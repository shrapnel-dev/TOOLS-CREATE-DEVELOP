import { mountTextTool } from '../core/tool-ui.js';

function shuffled(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const buffer = new Uint32Array(1);
    crypto.getRandomValues(buffer);
    const j = buffer[0] % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function run({ text, mode = 'asc' }) {
  if (!text) throw new Error('أدخل قائمة أسطر أولاً.');
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  let result;
  switch (mode) {
    case 'asc': result = [...lines].sort((a, b) => a.localeCompare(b, 'ar')); break;
    case 'desc': result = [...lines].sort((a, b) => b.localeCompare(a, 'ar')); break;
    case 'length': result = [...lines].sort((a, b) => a.length - b.length || a.localeCompare(b, 'ar')); break;
    case 'random': result = shuffled(lines); break;
    default: throw new Error('نمط ترتيب غير معروف.');
  }
  return { text: result.join('\n'), lines: result.length };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'sort-lines', run,
      fields: [{
        type: 'select', id: 'mode', label: 'طريقة الترتيب', value: 'asc',
        options: [
          { value: 'asc', label: 'أبجدي' }, { value: 'desc', label: 'عكسي' },
          { value: 'length', label: 'بالطول' }, { value: 'random', label: 'خلط عشوائي' },
        ],
      }],
    });
  },
};
