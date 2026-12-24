import { mountFileTool } from '../core/file-ui.js';
import { loadImage, pixelsFromImage, imageFromPixels, canvasBlob, grayscalePixels } from '../core/image.js';

export function run({ pixels, amount = 1 }) {
  const result = grayscalePixels(pixels, amount);
  return { text: `تم تطبيق التدرج الرمادي بشدة ${Math.round(Number(amount) * 100)}%`, pixels: result };
}

async function processFile(file, { amount }) {
  const result = grayscalePixels(pixelsFromImage(await loadImage(file)), amount);
  const blob = await canvasBlob(imageFromPixels(result), 'image/png');
  return { blob, filename: 'shathaya-grayscale.png', text: `تم تطبيق التدرج الرمادي بشدة ${Math.round(Number(amount) * 100)}%` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'image-grayscale', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'الصورة', fields: [{ type: 'input', id: 'amount', label: 'الشدة 0-1', inputType: 'number', value: 1 }],
      run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
