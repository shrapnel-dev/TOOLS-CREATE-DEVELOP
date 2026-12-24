import { mountFileTool } from '../core/file-ui.js';
import { loadImage } from '../core/image.js';

export function run({ name = 'image.png', size = 1000, type = 'image/png', width = 100, height = 50 }) {
  if (size < 0 || width <= 0 || height <= 0) throw new Error('معلومات الصورة غير صالحة.');
  const ratio = width / height;
  const suggestion = size > 1024 * 1024 ? 'يُقترح ضغط الصورة قبل الاستخدام.' : 'الحجم مناسب للاستخدام الويب.';
  return { text: `الملف: ${name}\nالنوع: ${type}\nالحجم: ${size} بايت\nالأبعاد: ${width}×${height}px\nالنسبة: ${ratio.toFixed(2)}\n${suggestion}`, width: Number(width), height: Number(height), ratio };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'image-info', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'الصورة', run: async ({ file }) => {
        const image = await loadImage(file);
        return run({ name: file.name, size: file.size, type: file.type, width: image.width, height: image.height });
      },
    });
  },
};
