import { mountFileTool } from '../core/file-ui.js';
import { loadImage, pixelsFromImage, imageFromPixels, canvasBlob, saturationHuePixels } from '../core/image.js';

export function run({ pixels, saturation = 0, hue = 0 }) {
  const result = saturationHuePixels(pixels, saturation, hue);
  return { text: `التشبع: ${saturation}%، الصبغة: ${hue}°`, pixels: result };
}

async function processFile(file, options) {
  const result = saturationHuePixels(pixelsFromImage(await loadImage(file)), options.saturation, options.hue);
  const blob = await canvasBlob(imageFromPixels(result), 'image/png');
  return { blob, filename: 'shathaya-color-adjusted.png', text: `التشبع: ${options.saturation}%، الصبغة: ${options.hue}°` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'image-saturation-hue', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'الصورة', fields: [{ type: 'input', id: 'saturation', label: 'التشبع -100 إلى 100', inputType: 'number', value: 0 }, { type: 'input', id: 'hue', label: 'الصبغة -180 إلى 180', inputType: 'number', value: 0 }],
      run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
