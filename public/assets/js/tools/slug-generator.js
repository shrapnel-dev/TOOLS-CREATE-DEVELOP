import { mountTextTool } from '../core/tool-ui.js';

export function run({ text, lang = 'en' }) {
  if (!text || !text.trim()) throw new Error('أدخل عنواناً أولاً.');
  const cleaned = text.replace(/[\u064B-\u0652\u0670\u0640]/g, '').trim();
  if (lang === 'ar') {
    const slug = cleaned.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').toLowerCase();
    if (!slug) throw new Error('تعذر توليد slug من هذا النص.');
    return slug;
  }
  const slug = cleaned.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  if (!slug) {
    throw new Error('لا يمكن توليد slug لاتيني من نص عربي دون قاموس تحويل؛ جرّب خيار «عربي».');
  }
  return slug;
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'slug-generator', run, actionLabel: 'ولّد',
      fields: [{
        type: 'select', id: 'lang', label: 'لغة الـ slug', value: 'en',
        options: [{ value: 'en', label: 'لاتيني' }, { value: 'ar', label: 'عربي' }],
      }],
    });
  },
};
