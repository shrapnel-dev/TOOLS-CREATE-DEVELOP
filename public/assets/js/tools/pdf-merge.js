import { mountFileTool } from '../core/file-ui.js';
import { pdfLibrary, blankPdf, loadPdf, pdfBytes, pdfBlob, copyPages } from '../core/pdf.js';

export async function run({ pageCounts = [2, 3] }) {
  if (!Array.isArray(pageCounts) || pageCounts.length < 2) throw new Error('اختر ملفين PDF على الأقل.');
  const { PDFDocument } = await pdfLibrary();
  const output = await PDFDocument.create();
  for (const count of pageCounts) {
    const source = await blankPdf(count);
    await copyPages(source, output, Array.from({ length: Number(count) }, (_, index) => index + 1));
  }
  const bytes = await pdfBytes(output);
  return { text: `تم دمج ${pageCounts.length} ملفات في ${output.getPageCount()} صفحة.`, pages: output.getPageCount(), bytesLength: bytes.length };
}

async function processFiles(files) {
  const { PDFDocument } = await pdfLibrary();
  const output = await PDFDocument.create();
  for (const file of files) {
    const source = await loadPdf(file);
    await copyPages(source, output, Array.from({ length: source.getPageCount() }, (_, index) => index + 1));
  }
  const bytes = await pdfBytes(output);
  return { blob: pdfBlob(bytes), filename: 'shathaya-merged.pdf', text: `تم دمج ${files.length} ملفات في ${output.getPageCount()} صفحة.` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'pdf-merge', accept: '.pdf,application/pdf', multiple: true, maxSize: 50 * 1024 * 1024,
      fileLabel: 'ملفات PDF (بالترتيب المطلوب)', run: ({ files }) => processFiles(files),
    });
  },
};
