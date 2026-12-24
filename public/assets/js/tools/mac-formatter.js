import { mountTextTool } from '../core/tool-ui.js';
import oui from '../data/oui-vendors.js';

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل عنوان MAC أولاً.');
  const hex = text.replace(/[^0-9a-fA-F]/g, '').toUpperCase();
  if (!/^[0-9A-F]{12}$/.test(hex)) throw new Error('عنوان MAC يجب أن يحوي 12 رقماً سدس عشرية.');
  const colon = hex.match(/.{2}/g).join(':');
  const dash = hex.match(/.{2}/g).join('-');
  const dot = `${hex.slice(0, 4)}.${hex.slice(4, 8)}.${hex.slice(8, 12)}`;
  const prefix = colon.split(':').slice(0, 3).join(':');
  const vendor = oui[prefix] || 'غير معروف في الجدول المحلي';
  return {
    text: `بنقطتين: ${colon}\nبشرطات: ${dash}\nبنقاط: ${dot}\nالمورّد (OUI محلي): ${vendor}`,
    valid: true,
    colon,
    vendor,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'mac-formatter', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'نسّق' });
  },
};
