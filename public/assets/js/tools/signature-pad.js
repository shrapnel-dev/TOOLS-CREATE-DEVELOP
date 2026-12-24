import { el } from '../core/ui.js';

export function run({ points = [], width = 300, height = 150, color = '#15181D' }) {
  if (!Array.isArray(points) || points.length < 2) throw new Error('أضف نقطتين على الأقل للتوقيع.');
  const valid = points.every((point) => Number.isFinite(Number(point.x)) && Number.isFinite(Number(point.y)));
  if (!valid) throw new Error('إحداثيات التوقيع غير صالحة.');
  const path = points.map((point, index) => `${index ? 'L' : 'M'}${Number(point.x)} ${Number(point.y)}`).join(' ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><path d="${path}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return { text: svg, svg, points: points.length };
}

export default {
  mount(root, ctx) {
    const canvas = el('canvas', { width: 600, height: 300, style: 'width:100%;max-width:600px;border:1px solid var(--color-border);border-radius:8px;background:#fff;touch-action:none' });
    const context = canvas.getContext('2d'); context.strokeStyle = '#15181D'; context.lineWidth = 2; context.lineCap = 'round';
    let drawing = false; let points = [];
    const position = (event) => { const rect = canvas.getBoundingClientRect(); return { x: (event.clientX - rect.left) * canvas.width / rect.width, y: (event.clientY - rect.top) * canvas.height / rect.height }; };
    canvas.addEventListener('pointerdown', (event) => { drawing = true; points = [position(event)]; canvas.setPointerCapture(event.pointerId); context.beginPath(); context.moveTo(points[0].x, points[0].y); });
    canvas.addEventListener('pointermove', (event) => { if (!drawing) return; const point = position(event); points.push(point); context.lineTo(point.x, point.y); context.stroke(); });
    canvas.addEventListener('pointerup', () => { drawing = false; });
    const save = el('button', { type: 'button', class: 'btn btn-primary', text: 'تنزيل SVG' });
    save.addEventListener('click', () => {
      try { const result = run({ points, width: canvas.width, height: canvas.height }); const blob = new Blob([result.svg], { type: 'image/svg+xml' }); const url = URL.createObjectURL(blob); const link = el('a', { href: url, download: 'shathaya-signature.svg' }); document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); ctx.recordUsage(); }
      catch (error) { ctx.toast(error.message, 'error'); }
    });
    const clear = el('button', { type: 'button', class: 'btn btn-ghost', text: 'مسح' });
    clear.addEventListener('click', () => { context.clearRect(0, 0, canvas.width, canvas.height); points = []; });
    root.append(canvas, el('div', { class: 'tool-actions' }, save, clear));
  },
};
