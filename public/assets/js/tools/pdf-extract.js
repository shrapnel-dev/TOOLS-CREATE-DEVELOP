import { mountFileTool } from '../core/file-ui.js';
import { pdfLibrary, loadPdf, pdfBytes, pdfBlob, copyPages, parseRanges } from '../core/pdf.js';

export async function run({ pageCount = 5, pages = '2-4' }) {
  const source = await (await import('../core/pdf.js')).blankPdf(pageCount);
  const selected = parseRanges(pages, Number(pageCount));
  const { PDFDocument } = await pdfLibrary();
  const output = await PDFDocument.create();
  await copyPages(source, output, selected);
  const bytes = await pdfBytes(output);
  return { text: `تم استخراج ${selected.length} صفحات.`, pages: output.getPageCount(), bytesLength: bytes.length };
}

async function processFile(file, { pages }) {
  const source = await loadPdf(file);
  const selected = parseRanges(pages, source.getPageCount());
  const { PDFDocument } = await pdfLibrary();
  const output = await PDFDocument.create();
  await copyPages(source, output, selected);
  const bytes = await pdfBytes(output);
  return { blob: pdfBlob(bytes), filename: 'shathaya-extracted.pdf', text: `تم استخراج ${selected.length} صفحات.` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'pdf-extract', accept: '.pdf,application/pdf', maxSize: 50 * 1024 * 1024,
      fileLabel: 'ملف PDF', fields: [{ type: 'input', id: 'pages', label: 'الصفحات أو النطاقات', value: '2-4', dir: 'ltr' }],
      run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
