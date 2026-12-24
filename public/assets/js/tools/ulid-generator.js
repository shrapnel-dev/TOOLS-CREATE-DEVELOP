import { mountTextTool } from '../core/tool-ui.js';

const ENCODING = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

export function ulid(now = Date.now()) {
  const time = now;
  let timePart = '';
  for (let i = 0; i < 10; i++) {
    timePart += ENCODING[Math.floor(time / Math.pow(2, 5 * (9 - i))) % 32];
  }
  const bytes = new Uint8Array(10);
  crypto.getRandomValues(bytes);
  let randomPart = '';
  for (let i = 0; i < 16; i++) {
    const bitIndex = i * 5;
    const byteIndex = Math.floor(bitIndex / 8);
    const offset = bitIndex % 8;
    let value = (bytes[byteIndex] >> (8 - offset - 5)) & 31;
    if (offset > 3 && byteIndex + 1 < 10) {
      value = ((bytes[byteIndex] << (offset - 3)) | (bytes[byteIndex + 1] >> (11 - offset))) & 31;
    }
    randomPart += ENCODING[value];
  }
  return timePart + randomPart;
}

export function run({ count = 1 }) {
  const n = Number(count);
  if (!Number.isInteger(n) || n < 1 || n > 1000) throw new Error('العدد يجب أن يكون بين 1 و 1000.');
  const ids = Array.from({ length: n }, () => ulid());
  const valid = ids.every((id) => /^[0-9A-HJKMNP-TV-Z]{26}$/.test(id));
  return { text: ids.join('\n'), count: n, ids, valid };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'ulid-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد',
      textLabel: 'عدد ULID (1-1000)', swapFrom: false,
      fields: [{ type: 'input', id: 'count', label: 'العدد', inputType: 'number', value: 1, min: 1, max: 1000 }],
    });
  },
};
