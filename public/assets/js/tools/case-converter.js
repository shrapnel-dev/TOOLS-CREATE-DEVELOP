import { mountTextTool } from '../core/tool-ui.js';

function wordsOf(text) {
  return text.split(/[\s_-]+/).filter(Boolean);
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

export function run({ text, mode = 'upper' }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  switch (mode) {
    case 'upper': return text.toUpperCase();
    case 'lower': return text.toLowerCase();
    case 'title': return text.replace(/\S+/g, capitalize);
    case 'sentence': return text.toLowerCase().replace(/(^\s*\w|[^\s\w]\s+\w)/g, (m) => m.toUpperCase());
    case 'camel': return wordsOf(text).map((w, i) => (i === 0 ? w.toLowerCase() : capitalize(w))).join('');
    case 'snake': return wordsOf(text).map((w) => w.toLowerCase()).join('_');
    case 'kebab': return wordsOf(text).map((w) => w.toLowerCase()).join('-');
    default: throw new Error('صيغة تحويل غير معروفة.');
  }
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'case-converter', run,
      fields: [{
        type: 'select', id: 'mode', label: 'الصيغة', value: 'upper',
        options: [
          { value: 'upper', label: 'UPPERCASE' }, { value: 'lower', label: 'lowercase' },
          { value: 'title', label: 'Title Case' }, { value: 'sentence', label: 'Sentence case' },
          { value: 'camel', label: 'camelCase' }, { value: 'snake', label: 'snake_case' },
          { value: 'kebab', label: 'kebab-case' },
        ],
      }],
    });
  },
};
