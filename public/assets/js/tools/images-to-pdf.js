import { mountFileTool } from '../core/file-ui.js';
import { pdfLibrary, pdfBytes, pdfBlob } from '../core/pdf.js';
import { base64ToBytes } from '../core/image.js';

const tinyPng = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

async function addImage(pdf, bytes, type) {
  const image = type === 'image/jpeg' ? await pdf.embedJpg(bytes) : await pdf.embedPng(bytes);
  const page = pdf.addPage([595.28, 841.89]);
  const scale = Math.min(515 / image.width, 742 / image.height);
  const width = image.width * scale; const height = image.height * scale;
  page.drawImage(image, { x: (595.28 - width) / 2, y: (841.89 - height) / 2, width, height });
}

export async function run({ images = [tinyPng] }) {
  if (!Array.isArray(images) || !images.length) throw new Error('اختر صورة واحدة على الأقل.');
  const { PDFDocument } = await pdfLibrary(); const pdf = await PDFDocument.create();
  for (const value of images) {
    const bytes = typeof value === 'string' ? base64ToBytes(value) : value instanceof Uint8Array ? value : new Uint8Array(value);
    await addImage(pdf, bytes, 'image/png');
  }
  const bytes = await pdfBytes(pdf);
  return { text: `تم إنشاء PDF من ${images.length} صور في ${pdf.getPageCount()} صفحات.`, pages: pdf.getPageCount(), bytesLength: bytes.length };
}

async function processFiles(files) {
  const { PDFDocument } = await pdfLibrary(); const pdf = await PDFDocument.create();
  for (const file of files) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (!['image/png', 'image/jpeg'].includes(file.type)) throw new Error(`الصورة ${file.name} يجب أن تكون PNG أو JPEG.`);
    await addImage(pdf, bytes, file.type);
  }
  const bytes = await pdfBytes(pdf);
  return { blob: pdfBlob(bytes), filename: 'shathaya-images.pdf', text: `تم إنشاء PDF من ${files.length} صور.` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'images-to-pdf', accept: 'image/png,image/jpeg', multiple: true, maxSize: 20 * 1024 * 1024,
      fileLabel: 'صور PNG أو JPEG بالترتيب', run: ({ files }) => processFiles(files),
    });
  },
};
