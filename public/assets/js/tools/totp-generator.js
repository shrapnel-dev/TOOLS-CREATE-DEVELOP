import { mountTextTool } from '../core/tool-ui.js';

const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

function base32Decode(secret) {
  const clean = secret.toUpperCase().replace(/[\s=]/g, '');
  let bits = 0;
  let value = 0;
  const bytes = [];
  for (const char of clean) {
    const index = B32.indexOf(char);
    if (index === -1) throw new Error('مفتاح Base32 يحوي أحرفاً غير صالحة.');
    value = (value << 5) | index;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 0xFF);
      bits -= 8;
    }
  }
  return Uint8Array.from(bytes);
}

async function hmacSha1(key, message) {
  const cryptoKey = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const signature = await crypto.subtle.sign('HMAC', cryptoKey, message);
  return new Uint8Array(signature);
}

export async function run({ secret, time, digits = 6, period = 30 }) {
  if (!secret || !secret.trim()) throw new Error('أدخل المفتاح Base32 أولاً.');
  const key = base32Decode(secret);
  const counter = Math.floor((time !== undefined ? Number(time) : Date.now() / 1000) / Number(period));
  const message = new Uint8Array(8);
  let c = counter;
  for (let i = 7; i >= 0; i--) {
    message[i] = c & 0xFF;
    c = Math.floor(c / 256);
  }
  const hash = await hmacSha1(key, message);
  const offset = hash[hash.length - 1] & 0x0F;
  const binary = ((hash[offset] & 0x7F) << 24) | (hash[offset + 1] << 16) | (hash[offset + 2] << 8) | hash[offset + 3];
  const code = String(binary % Math.pow(10, Number(digits))).padStart(Number(digits), '0');
  const current = time !== undefined ? Number(time) : Date.now() / 1000;
  const remaining = Math.ceil(Number(period) - (current % Number(period)));
  return { text: `الرمز: ${code}\nينتهي خلال: ${remaining} ثانية`, code, remaining };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'totp-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد الرمز',
      fields: [
        { type: 'input', id: 'digits', label: 'عدد الأرقام', inputType: 'number', value: 6, min: 6, max: 8 },
        { type: 'input', id: 'period', label: 'الفترة (ثانية)', inputType: 'number', value: 30 },
      ],
    });
  },
};
