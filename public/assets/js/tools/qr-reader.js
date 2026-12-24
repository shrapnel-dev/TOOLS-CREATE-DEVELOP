import { mountFileTool } from '../core/file-ui.js';
import { loadVendor } from '../core/vendor.js';
import { loadImage, pixelsFromImage } from '../core/image.js';

export async function run({ pixels }) {
  if (!pixels || !pixels.width || !pixels.height || !pixels.data?.length) throw new Error('بيانات الصورة غير صالحة.');
  const jsQR = await loadVendor('jsqr');
  const result = jsQR(new Uint8ClampedArray(pixels.data), pixels.width, pixels.height);
  if (!result || !result.data) throw new Error('لم نعثر على رمز QR مقروء في الصورة.');
  return { text: result.data, data: result.data };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'qr-reader', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'صورة تحتوي رمز QR', run: async ({ file }) => run({ pixels: pixelsFromImage(await loadImage(file)) }),
    });
  },
};
