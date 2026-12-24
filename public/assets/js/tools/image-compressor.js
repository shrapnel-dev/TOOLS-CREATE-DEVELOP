import { mountFileTool } from '../core/file-ui.js';
import { loadImage, drawToCanvas, canvasBlob } from '../core/image.js';

export function run({ originalSize = 1000, compressedSize = 250, format = 'image/jpeg' }) {
  const before = Number(originalSize);
  const after = Number(compressedSize);
  if (before <= 0 || after < 0 || after > before) throw new Error('قيما الحجم الأصلي/الناتج غير صالحتين.');
  const saved = Math.round((1 - after / before) * 100);
  return { text: `الحجم قبل: ${before} بايت\nالحجم بعد: ${after} بايت\nالتوفير: ${saved}%\nالصيغة: ${format}`, saved };
}

async function processFile(file, { format = 'image/jpeg', quality = 0.8 }) {
  const image = await loadImage(file);
  const canvas = drawToCanvas(image);
  const blob = await canvasBlob(canvas, format, Number(quality));
  const saved = Math.max(0, Math.round((1 - blob.size / file.size) * 100));
  return { blob, filename: `shathaya-compressed.${format === 'image/jpeg' ? 'jpg' : format.split('/')[1]}`, text: `الحجم قبل: ${file.size} بايت\nالحجم بعد: ${blob.size} بايت\nالتوفير: ${saved}%`, saved };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'image-compressor', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'صورة PNG أو JPEG أو WebP', fields: [
        { type: 'select', id: 'format', label: 'صيغة الناتج', value: 'image/jpeg', options: [{ value: 'image/jpeg', label: 'JPEG' }, { value: 'image/webp', label: 'WebP' }, { value: 'image/png', label: 'PNG' }] },
        { type: 'input', id: 'quality', label: 'الجودة 0-1', inputType: 'number', value: 0.8 },
      ],
      run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
