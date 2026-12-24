import { mountFileTool } from '../core/file-ui.js';
import { loadImage, drawToCanvas, canvasBlob } from '../core/image.js';

export function run({ format = 'image/png', quality = 0.9 }) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(format)) throw new Error('صيغة الصورة غير مدعومة.');
  const q = Number(quality);
  if (q < 0 || q > 1) throw new Error('الجودة يجب أن تكون بين 0 و 1.');
  return { text: `سيتم تحويل الصورة إلى ${format} بجودة ${q}`, format, quality: q };
}

async function processFile(file, options) {
  const image = await loadImage(file);
  const canvas = drawToCanvas(image);
  if (options.format === 'image/jpeg') {
    const background = document.createElement('canvas');
    background.width = canvas.width; background.height = canvas.height;
    const context = background.getContext('2d'); context.fillStyle = '#FFFFFF'; context.fillRect(0, 0, background.width, background.height); context.drawImage(canvas, 0, 0);
    const blob = await canvasBlob(background, options.format, Number(options.quality));
    return { blob, filename: 'shathaya-converted.jpg', text: `تم التحويل إلى JPEG` };
  }
  const blob = await canvasBlob(canvas, options.format, Number(options.quality));
  return { blob, filename: `shathaya-converted.${options.format.split('/')[1]}`, text: `تم التحويل إلى ${options.format}` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'image-converter', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'الصورة المصدر', fields: [
        { type: 'select', id: 'format', label: 'الصيغة الهدف', value: 'image/png', options: [{ value: 'image/png', label: 'PNG' }, { value: 'image/jpeg', label: 'JPEG' }, { value: 'image/webp', label: 'WebP' }] },
        { type: 'input', id: 'quality', label: 'الجودة', inputType: 'number', value: 0.9 },
      ], run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
