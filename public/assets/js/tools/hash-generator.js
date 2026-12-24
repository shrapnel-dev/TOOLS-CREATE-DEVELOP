import { mountTextTool } from '../core/tool-ui.js';
import { md5Text } from '../core/md5.js';

async function shaHex(algorithm, text) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest(algorithm, data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function run({ text }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  const md5Hash = md5Text(text);
  const sha1 = await shaHex('SHA-1', text);
  const sha256 = await shaHex('SHA-256', text);
  const sha512 = await shaHex('SHA-512', text);
  return {
    text: `MD5:    ${md5Hash}\nSHA-1:  ${sha1}\nSHA-256:${sha256}\nSHA-512:${sha512}`,
    md5: md5Hash, sha1, sha256, sha512,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'hash-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد الهاشات' });
  },
};
