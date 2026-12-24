import { mountTextTool } from '../core/tool-ui.js';

export function run({ text = '', wpmAr = 200, wpmEn = 250 }) {
  if (!String(text).trim()) throw new Error('أدخل نصاً لاحتساب زمن القراءة.');
  const arabic = wpmAr === undefined || wpmAr === null || wpmAr === '' ? 200 : Number(wpmAr);
  const english = wpmEn === undefined || wpmEn === null || wpmEn === '' ? 250 : Number(wpmEn);
  if (arabic <= 0 || english <= 0) throw new Error('سرعة القراءة يجب أن تكون أكبر من صفر.');
  const words = String(text).trim().split(/\s+/).length;
  const isArabic = /[\u0600-\u06FF]/.test(text);
  const minutes = words / (isArabic ? arabic : english);
  const seconds = Math.max(1, Math.round(minutes * 60));
  return { text: `الكلمات: ${words}\nاللغة: ${isArabic ? 'عربية' : 'إنجليزية'}\nزمن القراءة: ${minutes < 1 ? `${seconds} ثانية` : `${minutes.toFixed(1)} دقيقة`}`, words, seconds };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'reading-time', run, actionLabel: 'احسب', swapFrom: false, textLabel: 'النص', filename: 'shathaya-reading-time.txt',
      fields: [{ type: 'input', id: 'wpmAr', label: 'كلمة/دقيقة عربي', inputType: 'number', value: 200 }, { type: 'input', id: 'wpmEn', label: 'كلمة/دقيقة إنجليزي', inputType: 'number', value: 250 }],
    });
  },
};
