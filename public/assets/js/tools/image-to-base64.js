import { mountFileTool } from '../core/file-ui.js';
import { bytesToBase64, fileToBase64 } from '../core/image.js';

export function run({ bytes = [104, 101, 108, 108, 111], type = 'image/png' }) {
  if (!type) throw new Error('نوع MIME مطلوب.');
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const uri = `data:${type};base64,${bytesToBase64(data)}`;
  return { text: uri, dataUri: uri, size: data.length, img: `<img src="${uri}" alt="صورة مضمّنة">` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'image-to-base64', accept: 'image/*', maxSize: 20 * 1024 * 1024,
      fileLabel: 'الصورة', outputLabel: 'Data URI ووسم img',
      run: async ({ file }) => {
        const dataUri = await fileToBase64(file);
        return { text: dataUri + '\n\n<img src="' + dataUri + '" alt="صورة مضمّنة">', dataUri };
      },
    });
  },
};
