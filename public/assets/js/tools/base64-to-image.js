import { mountFileTool } from '../core/file-ui.js';
import { base64ToBytes } from '../core/image.js';

export function run({ text = '' }) {
  const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=\s]+)$/.exec(String(text).trim());
  if (!match) throw new Error('أدخل Data URI صحيحاً لصورة Base64.');
  const bytes = base64ToBytes(match[2]);
  if (!bytes.length) throw new Error('بيانات Base64 فارغة.');
  return { text: `النوع: ${match[1]}\nالحجم: ${bytes.length} بايت`, mime: match[1], bytes: bytes.length };
}

async function processText(text) {
  const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=\s]+)$/.exec(String(text).trim());
  if (!match) throw new Error('أدخل Data URI صحيحاً لصورة Base64.');
  const bytes = base64ToBytes(match[2]);
  const blob = new Blob([bytes], { type: match[1] });
  return { blob, filename: `shathaya-restored.${match[1].split('/')[1]}`, text: `النوع: ${match[1]}\nالحجم: ${bytes.length} بايت` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'base64-to-image', hideFile: true, requiredFiles: false,
      fields: [{ type: 'textarea', id: 'text', label: 'Data URI للصورة', dir: 'ltr' }],
      run: ({ text }) => processText(text),
    });
  },
};
