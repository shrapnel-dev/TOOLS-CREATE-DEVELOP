import { mountFileTool } from '../core/file-ui.js';
import { loadImage, pixelsFromImage } from '../core/image.js';

export function run({ pixels, x = 0, y = 0 }) {
  if (!pixels || !Number.isInteger(pixels.width) || !Number.isInteger(pixels.height)) throw new Error('بيانات الصورة غير صالحة.');
  const px = Number(x); const py = Number(y);
  if (px < 0 || py < 0 || px >= pixels.width || py >= pixels.height) throw new Error('إحداثيات البكسل خارج الصورة.');
  const index = (py * pixels.width + px) * 4;
  const [r, g, b, a] = pixels.data.slice(index, index + 4);
  const hex = '#' + [r, g, b].map((value) => value.toString(16).padStart(2, '0')).join('').toUpperCase();
  return { text: `HEX: ${hex}\nRGB: ${r}, ${g}, ${b}\nAlpha: ${a}`, hex, rgb: { r, g, b }, alpha: a };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'image-color-picker', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'الصورة', fields: [{ type: 'input', id: 'x', label: 'إحداثي X', inputType: 'number', value: 0 }, { type: 'input', id: 'y', label: 'إحداثي Y', inputType: 'number', value: 0 }],
      run: async ({ file, x, y }) => run({ pixels: pixelsFromImage(await loadImage(file)), x, y }),
    });
  },
};
