import { mountTextTool } from '../core/tool-ui.js';

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل قيمة الهاش أولاً.');
  const value = text.trim();
  const guesses = [];
  if (/^\$2[aby]\$\d{2}\$/.test(value)) guesses.push('bcrypt');
  if (/^[a-f0-9]{32}$/i.test(value)) guesses.push('MD5');
  if (/^[a-f0-9]{40}$/i.test(value)) guesses.push('SHA-1');
  if (/^[a-f0-9]{64}$/i.test(value)) guesses.push('SHA-256');
  if (/^[a-f0-9]{128}$/i.test(value)) guesses.push('SHA-512');
  if (/^[a-f0-9]+$/i.test(value) && guesses.length === 0) guesses.push('هاش Hex بطول غير معروف');
  if (value.split('.').length === 3) guesses.push('JWT (توكن)');
  if (!guesses.length) guesses.push('غير معروف — قد يكون نصاً عادياً');
  return {
    text: `الاحتمالات: ${guesses.join('، ')}\nإخلاء مسؤولية: هذا استدلال شكلي بالطول والمحارف فقط، وليس تأكيداً لنوع الهاش.`,
    guesses,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'hash-identifier', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'خمّن' });
  },
};
