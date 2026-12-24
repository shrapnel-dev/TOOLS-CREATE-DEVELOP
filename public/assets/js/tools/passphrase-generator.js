import { mountTextTool } from '../core/tool-ui.js';
import { WORDS_AR, WORDS_EN, randomWords } from '../core/wordlist.js';

export function run({ words = 4, separator = '-', lang = 'en' }) {
  const n = Number(words);
  if (!Number.isInteger(n) || n < 2 || n > 20) throw new Error('عدد الكلمات يجب أن يكون بين 2 و 20.');
  const list = lang === 'ar' ? WORDS_AR : WORDS_EN;
  const selected = randomWords(list, n, true);
  return { text: selected.join(separator), words: selected, count: n };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'passphrase-generator', run, actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'عدد الكلمات (2-20)',
      fields: [
        { type: 'input', id: 'words', label: 'عدد الكلمات', inputType: 'number', value: 4, min: 2, max: 20 },
        { type: 'input', id: 'separator', label: 'الفاصل', value: '-' },
        {
          type: 'select', id: 'lang', label: 'اللغة', value: 'en',
          options: [{ value: 'en', label: 'إنجليزي' }, { value: 'ar', label: 'عربي' }],
        },
      ],
    });
  },
};
