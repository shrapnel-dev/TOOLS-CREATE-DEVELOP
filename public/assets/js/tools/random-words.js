import { mountTextTool } from '../core/tool-ui.js';
import { WORDS_AR, WORDS_EN, randomWords } from '../core/wordlist.js';

export function run({ count = 5, lang = 'ar' }) {
  const n = Number(count);
  if (!Number.isInteger(n) || n < 1 || n > 100) throw new Error('العدد يجب أن يكون بين 1 و 100.');
  const list = lang === 'en' ? WORDS_EN : WORDS_AR;
  const words = randomWords(list, n, true);
  return { text: words.join(' '), words, count: n, unique: new Set(words).size };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'random-words', run, actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'عدد الكلمات (1-100)',
      fields: [
        { type: 'input', id: 'count', label: 'العدد', inputType: 'number', value: 5, min: 1, max: 100 },
        {
          type: 'select', id: 'lang', label: 'اللغة', value: 'ar',
          options: [{ value: 'ar', label: 'عربي' }, { value: 'en', label: 'إنجليزي' }],
        },
      ],
    });
  },
};
