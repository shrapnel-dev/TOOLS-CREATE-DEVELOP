import { mountTextTool } from '../core/tool-ui.js';

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function run({ text, find, replace = '', useRegex = false, caseSensitive = true }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  if (!find) throw new Error('أدخل نص البحث أولاً.');
  let regex;
  try {
    regex = useRegex ? new RegExp(find, caseSensitive ? 'g' : 'gi') : new RegExp(escapeRegExp(find), caseSensitive ? 'g' : 'gi');
  } catch (e) {
    throw new Error('التعبير المنتظم غير صالح. تحقق من صيغته ثم أعد المحاولة.');
  }
  const matches = text.match(regex);
  const count = matches ? matches.length : 0;
  return { text: text.replace(regex, replace), replacements: count };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'find-replace', run,
      fields: [
        { type: 'input', id: 'find', label: 'البحث عن' },
        { type: 'input', id: 'replace', label: 'الاستبدال بـ' },
        { type: 'checkbox', id: 'useRegex', label: 'استخدام تعبير منتظم (Regex)' },
        { type: 'checkbox', id: 'caseSensitive', label: 'مراعاة حالة الأحرف' },
      ],
    });
  },
};
