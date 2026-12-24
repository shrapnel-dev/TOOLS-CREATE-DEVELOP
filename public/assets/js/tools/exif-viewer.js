import { mountFileTool } from '../core/file-ui.js';
import { parseExif, publicExif } from '../core/exif.js';

export function run({ bytes = [], includeGps = false }) {
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const exif = publicExif(parseExif(data), includeGps === true || includeGps === 'true');
  return { text: JSON.stringify(exif, null, 2), exif, count: Object.keys(exif).length };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'exif-viewer', accept: '.jpg,.jpeg,image/jpeg', maxSize: 20 * 1024 * 1024,
      fileLabel: 'صورة JPEG', fields: [{ type: 'checkbox', id: 'includeGps', label: 'إظهار الإحداثيات GPS (بطلب صريح)' }],
      run: async ({ file, includeGps }) => run({ bytes: new Uint8Array(await file.arrayBuffer()), includeGps }),
    });
  },
};
