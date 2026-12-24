import { mountFileTool } from '../core/file-ui.js';
import { loadImage, pixelsFromImage, imageFromPixels, canvasBlob, brightnessContrastPixels } from '../core/image.js';

export function run({ pixels, brightness = 0, contrast = 0 }) {
  const result = brightnessContrastPixels(pixels, brightness, contrast);
  return { text: `السطوع: ${brightness}%، التباين: ${contrast}%`, pixels: result };
}

async function processFile(file, options) {
  const result = brightnessContrastPixels(pixelsFromImage(await loadImage(file)), options.brightness, options.contrast);
  const blob = await canvasBlob(imageFromPixels(result), 'image/png');
  return { blob, filename: 'shathaya-adjusted.png', text: `السطوع: ${options.brightness}%، التباين: ${options.contrast}%` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'image-brightness-contrast', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'الصورة', fields: [{ type: 'input', id: 'brightness', label: 'السطوع -100 إلى 100', inputType: 'number', value: 0 }, { type: 'input', id: 'contrast', label: 'التباين -100 إلى 100', inputType: 'number', value: 0 }],
      run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
