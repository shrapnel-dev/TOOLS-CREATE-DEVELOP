import { mountTextTool } from '../core/tool-ui.js';

function decodePart(part) {
  const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

export function run({ token }) {
  if (!token || !token.trim()) throw new Error('أدخل توكن JWT أولاً.');
  const parts = token.trim().split('.');
  if (parts.length !== 3) throw new Error('توكن JWT يجب أن يتكون من 3 أقسام مفصولة بنقاط.');
  let header;
  let payload;
  try {
    header = decodePart(parts[0]);
    payload = decodePart(parts[1]);
  } catch (e) {
    throw new Error('تعذر فك رأس أو حمولة التوكن. تأكد أنه JWT صالح.');
  }
  const now = Math.floor(Date.now() / 1000);
  const result = {
    header,
    payload,
    expiresAt: payload.exp ? new Date(payload.exp * 1000).toISOString() : null,
    expired: payload.exp ? payload.exp < now : null,
    warning: 'لم يتم التحقق من التوقيع؛ هذه الأداة تفك الترميز فقط ولا تتحقق من صحة التوكن.',
  };
  return { text: JSON.stringify(result, null, 2), expired: result.expired };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'jwt-decoder', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'فك الترميز' });
  },
};
