import { mountFileTool } from '../core/file-ui.js';
import { loadImage, drawToCanvas, canvasBlob } from '../core/image.js';
import { loadVendor } from '../core/vendor.js';

function parseSizes(value) {
  const sizes = String(value).split(',').map((item) => Number(item.trim())).filter((item) => Number.isFinite(item) && item > 0);
  if (!sizes.length || sizes.some((size) => size > 1024)) throw new Error('المقاسات يجب أن تكون أرقاماً بين 1 و 1024.');
  return [...new Set(sizes)];
}

export function run({ sizes = '16,32,48,180,192,512' }) {
  const list = parseSizes(sizes);
  const html = list.map((size) => `<link rel="icon" type="image/png" sizes="${size}x${size}" href="/favicon-${size}.png">`).join('\n');
  return { text: html, files: list, count: list.length };
}

async function processFile(file, { sizes }) {
  const image = await loadImage(file);
  const side = Math.min(image.width, image.height);
  const sourceX = (image.width - side) / 2;
  const sourceY = (image.height - side) / 2;
  const JSZip = await loadVendor('zip');
  const zip = new JSZip();
  const list = parseSizes(sizes);
  for (const size of list) {
    const canvas = document.createElement('canvas');
    canvas.width = size; canvas.height = size;
    canvas.getContext('2d').drawImage(image, sourceX, sourceY, side, side, 0, 0, size, size);
    zip.file(`favicon-${size}.png`, await canvasBlob(canvas, 'image/png'));
  }
  const html = list.map((size) => `<link rel="icon" type="image/png" sizes="${size}x${size}" href="/favicon-${size}.png">`).join('\n');
  zip.file('favicon.html', html);
  const blob = await zip.generateAsync({ type: 'blob' });
  return { blob, filename: 'shathaya-favicons.zip', text: html };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'favicon-generator', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'صورة مربعة أو سيتم قصها تلقائياً', fields: [{ type: 'input', id: 'sizes', label: 'المقاسات مفصولة بفواصل', value: '16,32,48,180,192,512', dir: 'ltr' }],
      run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
