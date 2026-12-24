import { mountFileTool } from '../core/file-ui.js';
import { loadImage, canvasBlob } from '../core/image.js';

export function run({ degrees = 90, flipHorizontal = false, flipVertical = false, sourceWidth = 100, sourceHeight = 50 }) {
  const angle = Number(degrees);
  if (![0, 90, 180, 270].includes(angle)) throw new Error('الزاوية يجب أن تكون 0 أو 90 أو 180 أو 270.');
  const swapped = angle % 180 !== 0;
  return { degrees: angle, width: swapped ? Number(sourceHeight) : Number(sourceWidth), height: swapped ? Number(sourceWidth) : Number(sourceHeight), text: `التدوير: ${angle}°` };
}

async function processFile(file, options) {
  const image = await loadImage(file);
  const angle = Number(options.degrees);
  const result = run({ ...options, sourceWidth: image.width, sourceHeight: image.height });
  const canvas = document.createElement('canvas');
  canvas.width = result.width; canvas.height = result.height;
  const context = canvas.getContext('2d');
  context.translate(canvas.width / 2, canvas.height / 2);
  context.rotate(angle * Math.PI / 180);
  context.scale(options.flipHorizontal === true || options.flipHorizontal === 'true' ? -1 : 1, options.flipVertical === true || options.flipVertical === 'true' ? -1 : 1);
  context.drawImage(image, -image.width / 2, -image.height / 2);
  const blob = await canvasBlob(canvas, 'image/png');
  return { blob, filename: 'shathaya-rotated.png', text: result.text };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'image-rotate-flip', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'الصورة', fields: [
        { type: 'select', id: 'degrees', label: 'التدوير', value: 90, options: [0, 90, 180, 270].map((value) => ({ value, label: `${value}°` })) },
        { type: 'checkbox', id: 'flipHorizontal', label: 'انعكاس أفقي' }, { type: 'checkbox', id: 'flipVertical', label: 'انعكاس رأسي' },
      ], run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
