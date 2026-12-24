import { mountTextTool } from '../core/tool-ui.js';
import { aesEncrypt } from '../core/aes.js';

export async function run({ text, password }) {
  if (!text) throw new Error('أدخل النص المطلوب تشفيره أولاً.');
  if (!password) throw new Error('أدخل كلمة سر للتشفير.');
  if (password.length < 8) throw new Error('كلمة السر يجب أن تكون 8 أحرف على الأقل.');
  const payload = await aesEncrypt(text, password);
  return { text: payload, format: 'base64 (salt+iv+ciphertext)' };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'aes-encrypt', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'شفّر',
      fields: [{ type: 'input', id: 'password', label: 'كلمة السر (8+ أحرف)' }],
    });
  },
};
