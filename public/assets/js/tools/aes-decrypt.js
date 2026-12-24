import { mountTextTool } from '../core/tool-ui.js';
import { aesDecrypt } from '../core/aes.js';

export async function run({ text, password }) {
  if (!text) throw new Error('أدخل النص المشفر Base64 أولاً.');
  if (!password) throw new Error('أدخل كلمة السر لفك التشفير.');
  try {
    const plain = await aesDecrypt(text, password);
    return { text: plain };
  } catch (e) {
    throw new Error('فشل فك التشفير: كلمة السر غير صحيحة أو البيانات تالفة.');
  }
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'aes-decrypt', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'فك التشفير',
      fields: [{ type: 'input', id: 'password', label: 'كلمة السر' }],
    });
  },
};
