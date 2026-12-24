import { mountFileTool } from '../core/file-ui.js';
import { loadImage, pixelsFromImage, extractPalette } from '../core/image.js';

export function run({ pixels, count = 6 }) {
  const colors = extractPalette(pixels, count);
  if (!colors.length) throw new Error('لم توجد ألوان مرئية في الصورة.');
  return { text: colors.join('\n'), colors, count: colors.length };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'palette-extractor', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'الصورة', fields: [{ type: 'input', id: 'count', label: 'عدد الألوان 1-10', inputType: 'number', value: 6 }],
      run: async ({ file, count }) => run({ pixels: pixelsFromImage(await loadImage(file)), count }),
    });
  },
};
