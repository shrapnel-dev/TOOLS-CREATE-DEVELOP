import { mountTextTool } from '../core/tool-ui.js';

export async function run({ text, key, algorithm = 'SHA-256' }) {
  if (!text) throw new Error('أدخل الرسالة أولاً.');
  if (!key) throw new Error('أدخل المفتاح أولاً.');
  if (!['SHA-256', 'SHA-512'].includes(algorithm)) throw new Error('الخوارزمية المدعومة: SHA-256 و SHA-512.');
  const encoder = new TextEncoder();
  const cryptoKey = await crypto.subtle.importKey('raw', encoder.encode(key), { name: 'HMAC', hash: algorithm }, false, ['sign']);
  const signature = await crypto.subtle.sign('HMAC', cryptoKey, encoder.encode(text));
  const hex = [...new Uint8Array(signature)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return { text: hex, signature: hex, algorithm };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'hmac-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد HMAC',
      fields: [
        { type: 'input', id: 'key', label: 'المفتاح' },
        {
          type: 'select', id: 'algorithm', label: 'الخوارزمية', value: 'SHA-256',
          options: [{ value: 'SHA-256', label: 'HMAC-SHA256' }, { value: 'SHA-512', label: 'HMAC-SHA512' }],
        },
      ],
    });
  },
};
