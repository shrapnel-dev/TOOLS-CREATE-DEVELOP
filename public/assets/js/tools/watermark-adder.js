import { mountFileTool } from '../core/file-ui.js';
import { loadImage, canvasBlob } from '../core/image.js';

export function run({ text = '', position = 'bottom-right', opacity = 0.5, sourceWidth = 100, sourceHeight = 100 }) {
  if (!String(text).trim()) throw new Error('أدخل نص العلامة المائية.');
  const alpha = Number(opacity);
  if (alpha < 0 || alpha > 1) throw new Error('الشفافية يجب أن تكون بين 0 و 1.');
  const positions = {
    'top-left': [10, 10], 'top-center': [Number(sourceWidth) / 2, 10], 'top-right': [Number(sourceWidth) - 10, 10],
    'center': [Number(sourceWidth) / 2, Number(sourceHeight) / 2],
    'bottom-left': [10, Number(sourceHeight) - 10], 'bottom-center': [Number(sourceWidth) / 2, Number(sourceHeight) - 10], 'bottom-right': [Number(sourceWidth) - 10, Number(sourceHeight) - 10],
  };
  if (!positions[position]) throw new Error('موضع العلامة المائية غير مدعوم.');
  const [x, y] = positions[position];
  return { text: `العلامة: ${text}\nالموضع: ${position}\nالشفافية: ${alpha}`, x, y, opacity: alpha };
}

async function processFile(file, options) {
  const image = await loadImage(file);
  const result = run({ ...options, sourceWidth: image.width, sourceHeight: image.height });
  const canvas = document.createElement('canvas'); canvas.width = image.width; canvas.height = image.height;
  const context = canvas.getContext('2d'); context.drawImage(image, 0, 0);
  context.globalAlpha = result.opacity; context.fillStyle = '#FFFFFF'; context.strokeStyle = 'rgba(0,0,0,.45)'; context.lineWidth = 3;
  context.font = `${Math.max(16, image.width / 18)}px Arial`; context.textAlign = 'center'; context.textBaseline = 'middle';
  context.strokeText(options.text, result.x, result.y); context.fillText(options.text, result.x, result.y);
  const blob = await canvasBlob(canvas, 'image/png');
  return { blob, filename: 'shathaya-watermarked.png', text: result.text };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'watermark-adder', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'الصورة', fields: [
        { type: 'input', id: 'text', label: 'نص العلامة المائية' },
        { type: 'select', id: 'position', label: 'الموضع', value: 'bottom-right', options: ['top-left','top-center','top-right','center','bottom-left','bottom-center','bottom-right'].map((value) => ({ value, label: value })) },
        { type: 'input', id: 'opacity', label: 'الشفافية 0-1', inputType: 'number', value: 0.5 },
      ], run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
