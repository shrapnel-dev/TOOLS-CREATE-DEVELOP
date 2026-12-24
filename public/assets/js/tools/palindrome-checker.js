import { mountTextTool } from '../core/tool-ui.js';

export function run({ text }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  const normalized = text
    .replace(/[\u064B-\u0652\u0670]/g, '')
    .replace(/[^\p{L}\p{N}]/gu, '')
    .toLowerCase();
  const reversed = [...normalized].reverse().join('');
  const isPalindrome = normalized.length > 0 && normalized === reversed;
  return { text: isPalindrome ? 'نعم، النص متناظر ✓' : 'لا، النص ليس متناظراً', isPalindrome };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'palindrome-checker', run, actionLabel: 'تحقق' });
  },
};
