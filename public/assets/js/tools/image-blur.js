import { mountFileTool } from '../core/file-ui.js';
import { loadImage, pixelsFromImage, imageFromPixels, canvasBlob, blurPixels } from '../core/image.js';

export function run({ pixels, radius = 2 }) {
  const result = blurPixels(pixels, radius);
  return { text: `تم تطبيق تمويه بنصف قطر ${result ? Math.round(Number(radius)) : 0}px`, pixels: result };
}

async function processFile(file, { radius }) {
  const result = blurPixels(pixelsFromImage(await loadImage(file)), radius);
  const blob = await canvasBlob(imageFromPixels(result), 'image/png');
  return { blob, filename: 'shathaya-blurred.png', text: `تم تطبيق التمويه بنصف قطر ${Math.round(Number(radius))}px` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'image-blur', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'الصورة', fields: [{ type: 'input', id: 'radius', label: 'نصف قطر التمويه 0-20', inputType: 'number', value: 2 }],
      run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
