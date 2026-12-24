import { mountFileTool } from '../core/file-ui.js';
import { loadImage, drawToCanvas, canvasBlob } from '../core/image.js';

export function run({ x = 0, y = 0, width = 50, height = 50, sourceWidth = 100, sourceHeight = 100 }) {
  const values = [x, y, width, height].map(Number);
  if (values.some((value) => !Number.isFinite(value))) throw new Error('إحداثيات القص يجب أن تكون أرقاماً.');
  const [left, top, w, h] = values;
  if (left < 0 || top < 0 || w <= 0 || h <= 0 || left + w > Number(sourceWidth) || top + h > Number(sourceHeight)) throw new Error('منطقة القص خارج حدود الصورة.');
  return { x: left, y: top, width: w, height: h, text: `منطقة القص: ${left},${top} ${w}×${h}` };
}

async function processFile(file, options) {
  const image = await loadImage(file);
  const crop = run({ ...options, sourceWidth: image.width, sourceHeight: image.height });
  const canvas = document.createElement('canvas');
  canvas.width = crop.width; canvas.height = crop.height;
  canvas.getContext('2d').drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, crop.width, crop.height);
  const blob = await canvasBlob(canvas, 'image/png');
  return { blob, filename: 'shathaya-cropped.png', text: crop.text };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'image-cropper', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'الصورة المراد قصها', fields: [
        { type: 'input', id: 'x', label: 'X', inputType: 'number', value: 0 }, { type: 'input', id: 'y', label: 'Y', inputType: 'number', value: 0 },
        { type: 'input', id: 'width', label: 'عرض منطقة القص', inputType: 'number', value: 200 }, { type: 'input', id: 'height', label: 'ارتفاع منطقة القص', inputType: 'number', value: 200 },
      ], run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
