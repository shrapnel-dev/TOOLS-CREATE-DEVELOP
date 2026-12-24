import { mountFileTool } from '../core/file-ui.js';
import { pdfLibrary, blankPdf, loadPdf, pdfBytes, pdfBlob, copyPages, parseRanges } from '../core/pdf.js';

export async function run({ pageCount = 5, pages = '2' }) {
  const source = await blankPdf(pageCount);
  const removed = new Set(parseRanges(pages, Number(pageCount)));
  const kept = Array.from({ length: Number(pageCount) }, (_, index) => index + 1).filter((page) => !removed.has(page));
  if (!kept.length) throw new Error('لا يمكن حذف كل صفحات الملف.');
  const { PDFDocument } = await pdfLibrary();
  const output = await PDFDocument.create(); await copyPages(source, output, kept);
  const bytes = await pdfBytes(output);
  return { text: `تم حذف ${removed.size} صفحات وبقي ${kept.length}.`, pages: kept.length, bytesLength: bytes.length };
}

async function processFile(file, { pages }) {
  const source = await loadPdf(file);
  const removed = new Set(parseRanges(pages, source.getPageCount()));
  const kept = Array.from({ length: source.getPageCount() }, (_, index) => index + 1).filter((page) => !removed.has(page));
  if (!kept.length) throw new Error('لا يمكن حذف كل صفحات الملف.');
  const { PDFDocument } = await pdfLibrary(); const output = await PDFDocument.create(); await copyPages(source, output, kept);
  const bytes = await pdfBytes(output);
  return { blob: pdfBlob(bytes), filename: 'shathaya-without-pages.pdf', text: `تم حذف ${removed.size} صفحات.` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'pdf-delete', accept: '.pdf,application/pdf', maxSize: 50 * 1024 * 1024,
      fileLabel: 'ملف PDF', fields: [{ type: 'input', id: 'pages', label: 'الصفحات المراد حذفها', value: '2', dir: 'ltr' }],
      run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
