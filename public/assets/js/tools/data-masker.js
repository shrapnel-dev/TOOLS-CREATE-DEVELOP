import { mountTextTool } from '../core/tool-ui.js';

export function run({ text }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  let masked = 0;
  let result = text;
  result = result.replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, (email) => {
    masked++;
    const [local, domain] = email.split('@');
    return `${local.charAt(0)}***@${domain}`;
  });
  result = result.replace(/\b(?:\d[ -]*?){13,19}\b/g, (card) => {
    masked++;
    const digits = card.replace(/\D/g, '');
    return `****-****-****-${digits.slice(-4)}`;
  });
  result = result.replace(/(password|كلمة المرور)\s*[:=]\s*(\S+)/gi, (m, label) => {
    masked++;
    return `${label}: ***`;
  });
  return { text: result, masked };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'data-masker', run, actionLabel: 'أخفِ', outputLabel: 'النص المخفي + التقرير' });
  },
};
