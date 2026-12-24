import { mountFileTool } from '../core/file-ui.js';
import { canvasBlob } from '../core/image.js';

export function run({ svg = '', width = 512, height = 512, background = 'transparent' }) {
  if (!/<svg[\s>]/i.test(String(svg))) throw new Error('أدخل كود SVG صالحاً.');
  const w = Number(width); const h = Number(height);
  if (w <= 0 || h <= 0 || w > 10000 || h > 10000) throw new Error('الأبعاد يجب أن تكون بين 1 و 10000px.');
  return { text: `سيتم تحويل SVG إلى PNG ${w}×${h}px`, width: w, height: h, background };
}

async function processText(options) {
  const result = run(options);
  const url = URL.createObjectURL(new Blob([options.svg], { type: 'image/svg+xml' }));
  try {
    const image = new Image(); image.src = url; await image.decode();
    const canvas = document.createElement('canvas'); canvas.width = result.width; canvas.height = result.height;
    const context = canvas.getContext('2d');
    if (options.background !== 'transparent') { context.fillStyle = options.background; context.fillRect(0, 0, canvas.width, canvas.height); }
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await canvasBlob(canvas, 'image/png');
    return { blob, filename: 'shathaya-svg.png', text: `تم التحويل إلى PNG ${result.width}×${result.height}px` };
  } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'svg-to-png', hideFile: true, requiredFiles: false,
      fields: [
        { type: 'textarea', id: 'svg', label: 'كود SVG', dir: 'ltr' },
        { type: 'input', id: 'width', label: 'العرض', inputType: 'number', value: 512 }, { type: 'input', id: 'height', label: 'الارتفاع', inputType: 'number', value: 512 },
        { type: 'input', id: 'background', label: 'الخلفية أو transparent', value: 'transparent', dir: 'ltr' },
      ], run: (options) => processText(options),
    });
  },
};
