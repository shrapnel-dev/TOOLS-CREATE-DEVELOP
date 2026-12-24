import { mountFileTool } from '../core/file-ui.js';
import { loadImage, drawToCanvas, canvasBlob, parseDimensions } from '../core/image.js';

export function run({ width = 100, height = '', sourceWidth = 200, sourceHeight = 100, keepRatio = true }) {
  const dimensions = parseDimensions(width, height, sourceWidth, sourceHeight, keepRatio === true || keepRatio === 'true');
  return { ...dimensions, text: `الأبعاد الجديدة: ${dimensions.width} × ${dimensions.height}px` };
}

async function processFile(file, options) {
  const image = await loadImage(file);
  const dimensions = parseDimensions(options.width, options.height, image.width, image.height, options.keepRatio === true || options.keepRatio === 'true');
  const canvas = drawToCanvas(image, dimensions.width, dimensions.height);
  const blob = await canvasBlob(canvas, 'image/png');
  return { blob, filename: 'shathaya-resized.png', text: `الأبعاد الجديدة: ${dimensions.width} × ${dimensions.height}px` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'image-resizer', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'الصورة المراد تحجيمها', fields: [
        { type: 'input', id: 'width', label: 'العرض px', inputType: 'number', value: 800 },
        { type: 'input', id: 'height', label: 'الارتفاع px (اختياري)', inputType: 'number' },
        { type: 'checkbox', id: 'keepRatio', label: 'حفظ نسبة الأبعاد', checked: true },
      ], run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
