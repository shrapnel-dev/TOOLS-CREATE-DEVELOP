import { mountTextTool } from '../core/tool-ui.js';
import disposable from '../data/disposable-domains.js';

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل بريداً إلكترونياً أولاً.');
  const email = text.trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  if (!valid) return { text: 'بريد غير صالح — تحقق من الصيغة (name@domain.tld).', valid: false, disposable: false };
  const domain = email.split('@')[1].toLowerCase();
  const isDisposable = disposable.includes(domain);
  return {
    text: isDisposable
      ? 'الصيغة صالحة ✓ لكن النطاق مدرج في قائمة النطاقات المؤقتة — احذر.'
      : 'بريد صالح ✓ (الصيغة فقط؛ لا تحقق من وجوده فعلاً).',
    valid: true,
    disposable: isDisposable,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'email-validator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'تحقق' });
  },
};
