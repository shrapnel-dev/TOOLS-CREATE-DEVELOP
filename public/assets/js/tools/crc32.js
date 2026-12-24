import { mountTextTool } from '../core/tool-ui.js';

const TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

export function crc32Bytes(bytes) {
  let crc = 0xFFFFFFFF;
  for (const byte of bytes) crc = TABLE[(crc ^ byte) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

export function run({ text, bytes }) {
  let data;
  if (bytes) data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  else if (text) data = new TextEncoder().encode(text);
  else throw new Error('أدخل نصاً أو ملفاً أولاً.');
  const value = crc32Bytes(data);
  const hex = value.toString(16).toUpperCase().padStart(8, '0');
  return { text: `CRC32: ${hex} (decimal: ${value})`, hex, value };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'crc32', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'احسب' });
  },
};
