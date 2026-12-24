import { loadVendor } from './vendor.js';

export async function qrMatrix(text, errorCorrection = 'M') {
  if (!String(text || '').trim()) throw new Error('أدخل نصاً أو رابطاً لتوليد رمز QR.');
  const qrcode = await loadVendor('qrcode');
  const qr = qrcode(0, errorCorrection);
  qr.addData(String(text));
  qr.make();
  const count = qr.getModuleCount();
  const matrix = [];
  for (let row = 0; row < count; row += 1) {
    matrix[row] = [];
    for (let column = 0; column < count; column += 1) matrix[row][column] = qr.isDark(row, column);
  }
  return matrix;
}

export function matrixToSvg(matrix, margin = 4, background = '#FFFFFF', foreground = '#000000') {
  const count = matrix.length;
  const size = count + margin * 2;
  let path = '';
  for (let row = 0; row < count; row += 1) for (let column = 0; column < count; column += 1) {
    if (matrix[row][column]) path += `M${column + margin} ${row + margin}h1v1h-1z`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="${background}"/><path d="${path}" fill="${foreground}"/></svg>`;
}

export function matrixToPixels(matrix, scale = 4, margin = 4) {
  const count = matrix.length;
  const size = (count + margin * 2) * scale;
  const data = new Uint8ClampedArray(size * size * 4);
  data.fill(255);
  for (let row = 0; row < count; row += 1) for (let column = 0; column < count; column += 1) {
    if (!matrix[row][column]) continue;
    for (let y = 0; y < scale; y += 1) for (let x = 0; x < scale; x += 1) {
      const px = (column + margin) * scale + x;
      const py = (row + margin) * scale + y;
      const index = (py * size + px) * 4;
      data[index] = 0; data[index + 1] = 0; data[index + 2] = 0; data[index + 3] = 255;
    }
  }
  return { width: size, height: size, data: [...data] };
}
