import { mountTextTool } from '../core/tool-ui.js';
import { md5Bytes } from '../core/md5.js';
import { bytesToHex } from '../core/random.js';

async function shaHex(algorithm, bytes) {
  const digest = await crypto.subtle.digest(algorithm, bytes);
  return bytesToHex(new Uint8Array(digest));
}

export async function run({ text, bytes }) {
  let data;
  if (bytes) data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  else if (text !== undefined && text !== '') data = new TextEncoder().encode(text);
  else throw new Error('أدخل ملفاً أو نصاً لحساب البصمة.');
  if (data.length > 50 * 1024 * 1024) throw new Error('حجم الملف يتجاوز 50MB. جرّب ملفاً أصغر.');
  const sha256 = await shaHex('SHA-256', data);
  const sha1 = await shaHex('SHA-1', data);
  const md5 = md5Bytes(data);
  return { text: `SHA-256: ${sha256}\nSHA-1: ${sha1}\nMD5: ${md5}`, sha256, sha1, md5, size: data.length };
}

export default {
  mount(root, ctx) {
    const input = document.createElement('input');
    input.type = 'file';
    input.className = 'input';
    input.id = 'checksum-file';
    const status = document.createElement('p');
    status.className = 'page-sub';
    const output = document.createElement('textarea');
    output.className = 'textarea output-area';
    output.readOnly = true;
    output.rows = 5;
    input.addEventListener('change', async () => {
      const file = input.files[0];
      if (!file) return;
      if (file.size > 50 * 1024 * 1024) {
        status.textContent = 'حجم الملف يتجاوز 50MB. جرّب ملفاً أصغر.';
        return;
      }
      status.textContent = `جارٍ الحساب… (${file.name}, ${file.size} بايت)`;
      const buffer = await file.arrayBuffer();
      try {
        const result = await run({ bytes: new Uint8Array(buffer) });
        output.value = result.text;
        status.textContent = 'تم الحساب محلياً داخل متصفحك ✓';
        ctx.recordUsage();
      } catch (e) {
        status.textContent = e.message;
      }
    });
    const field = document.createElement('div');
    field.className = 'field';
    const label = document.createElement('label');
    label.htmlFor = 'checksum-file';
    label.textContent = 'اختر ملفاً (≤ 50MB) — المعالجة داخل متصفحك';
    field.append(label, input, status);
    const outField = document.createElement('div');
    outField.className = 'field';
    const outLabel = document.createElement('label');
    outLabel.textContent = 'البصمات';
    outField.append(outLabel, output);
    root.append(field, outField);
  },
};
