import { mountFileTool } from '../core/file-ui.js';
import { canvasBlob } from '../core/image.js';

function escapeXml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function validColor(value) {
  return /^#[0-9a-fA-F]{6}$/.test(value);
}

export function run({ width = 600, height = 400, bg = '#E2F2EE', color = '#0E7C66', text = 'SHATHAYA', format = 'svg' }) {
  const w = Number(width); const h = Number(height);
  if (w <= 0 || h <= 0 || w > 10000 || h > 10000) throw new Error('الأبعاد يجب أن تكون بين 1 و 10000px.');
  if (!validColor(bg) || !validColor(color)) throw new Error('استخدم ألوان HEX من 6 محارف.');
  if (!['svg', 'png'].includes(format)) throw new Error('الصيغة المدعومة SVG أو PNG.');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="${bg}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="${color}" font-family="Arial,sans-serif" font-size="${Math.max(16, Math.min(w, h) / 6)}">${escapeXml(text)}</text></svg>`;
  return { text: svg, svg, width: w, height: h, mime: format === 'png' ? 'image/png' : 'image/svg+xml' };
}

async function processText(options) {
  const result = run(options);
  if (options.format === 'svg') return { blob: new Blob([result.svg], { type: 'image/svg+xml' }), filename: 'shathaya-placeholder.svg', text: result.svg };
  const canvas = document.createElement('canvas'); canvas.width = result.width; canvas.height = result.height;
  const context = canvas.getContext('2d'); context.fillStyle = options.bg; context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = options.color; context.textAlign = 'center'; context.textBaseline = 'middle'; context.font = `${Math.max(16, Math.min(canvas.width, canvas.height) / 6)}px Arial`;
  context.fillText(options.text || 'SHATHAYA', canvas.width / 2, canvas.height / 2);
  return { blob: await canvasBlob(canvas, 'image/png'), filename: 'shathaya-placeholder.png', text: `تم توليد PNG ${result.width}×${result.height}` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'placeholder-generator', hideFile: true, requiredFiles: false,
      fields: [
        { type: 'input', id: 'width', label: 'العرض', inputType: 'number', value: 600 }, { type: 'input', id: 'height', label: 'الارتفاع', inputType: 'number', value: 400 },
        { type: 'input', id: 'bg', label: 'الخلفية HEX', value: '#E2F2EE', dir: 'ltr' }, { type: 'input', id: 'color', label: 'لون النص HEX', value: '#0E7C66', dir: 'ltr' },
        { type: 'input', id: 'text', label: 'النص', value: 'SHATHAYA' }, { type: 'select', id: 'format', label: 'الصيغة', value: 'svg', options: [{ value: 'svg', label: 'SVG' }, { value: 'png', label: 'PNG' }] },
      ], run: (options) => processText(options),
    });
  },
};
