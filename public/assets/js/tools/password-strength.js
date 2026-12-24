import { mountTextTool } from '../core/tool-ui.js';

const COMMON = new Set(['password', '123456', '12345678', 'qwerty', '000000', '111111', 'abc123', 'password1']);

export function run({ text }) {
  if (!text) throw new Error('أدخل كلمة مرور لتقييمها (تبقى على جهازك).');
  const reasons = [];
  let classes = 0;
  if (/[a-z]/.test(text)) classes++;
  if (/[A-Z]/.test(text)) classes++;
  if (/\d/.test(text)) classes++;
  if (/[^a-zA-Z0-9]/.test(text)) classes++;
  if (text.length < 8) reasons.push('القصة قصيرة (أقل من 8 أحرف)');
  if (classes < 3) reasons.push('تنويع المحارف قليل (حروف/أرقام/رموز)');
  if (COMMON.has(text.toLowerCase())) reasons.push('كلمة مرور شائعة مكشوفة');
  if (/(.)\1{2,}/.test(text)) reasons.push('محارف مكررة متتالية');
  const charset = 26 + (/[A-Z]/.test(text) ? 26 : 0) + (/\d/.test(text) ? 10 : 0) + (/[^a-zA-Z0-9]/.test(text) ? 33 : 0);
  const entropy = text.length * Math.log2(charset || 26);
  let score = 0;
  if (text.length >= 8) score = 1;
  if (text.length >= 12 && classes >= 3) score = 2;
  if (text.length >= 16 && classes >= 4 && entropy >= 80) score = 3;
  if (text.length >= 20 && classes >= 4 && entropy >= 100 && reasons.length === 0) score = 4;
  const labels = ['ضعيفة جداً', 'ضعيفة', 'مقبولة', 'قوية', 'قوية جداً'];
  return { text: `القوة: ${labels[score]}\nبتات عشوائية تقديرية: ${Math.round(entropy)}\n${reasons.length ? 'أسباب الضعف: ' + reasons.join('، ') : 'لا أسباب ضعف واضحة'}`, score, reasons, entropy: Math.round(entropy) };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'password-strength', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'قيّم' });
  },
};
