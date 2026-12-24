import { mountFileTool } from '../core/file-ui.js';
import { qrMatrix, matrixToSvg, matrixToPixels } from '../core/qr.js';
import { imageFromPixels, canvasBlob } from '../core/image.js';

export async function run({ text = '', errorCorrection = 'M', margin = 4 }) {
  const matrix = await qrMatrix(text, errorCorrection);
  const svg = matrixToSvg(matrix, Number(margin));
  return { text: svg, svg, modules: matrix.length, margin: Number(margin) };
}

async function processText(options) {
  const matrix = await qrMatrix(options.text, options.errorCorrection);
  const margin = Number(options.margin);
  if (options.format === 'svg') {
    const svg = matrixToSvg(matrix, margin);
    return { blob: new Blob([svg], { type: 'image/svg+xml' }), filename: 'shathaya-qr.svg', text: svg };
  }
  const pixels = matrixToPixels(matrix, Math.max(1, Math.floor(Number(options.size) / (matrix.length + margin * 2))), margin);
  const blob = await canvasBlob(imageFromPixels(pixels), 'image/png');
  return { blob, filename: 'shathaya-qr.png', text: `رمز QR ${pixels.width}×${pixels.height}px` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'qr-generator', hideFile: true, requiredFiles: false,
      fields: [
        { type: 'textarea', id: 'text', label: 'النص أو الرابط', dir: 'ltr' },
        { type: 'select', id: 'errorCorrection', label: 'تصحيح الخطأ', value: 'M', options: ['L','M','Q','H'].map((value) => ({ value, label: value })) },
        { type: 'input', id: 'size', label: 'مقاس PNG', inputType: 'number', value: 256 }, { type: 'input', id: 'margin', label: 'الهامش', inputType: 'number', value: 4 },
        { type: 'select', id: 'format', label: 'الصيغة', value: 'png', options: [{ value: 'png', label: 'PNG' }, { value: 'svg', label: 'SVG' }] },
      ], run: (options) => processText(options),
    });
  },
};
