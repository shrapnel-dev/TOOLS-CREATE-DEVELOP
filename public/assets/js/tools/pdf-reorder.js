import { mountFileTool } from '../core/file-ui.js';
import { pdfLibrary, blankPdf, loadPdf, pdfBytes, pdfBlob, copyPages, parseOrder } from '../core/pdf.js';

export async function run({ pageCount = 3, order = '2,1,3' }) {
  const source = await blankPdf(pageCount);
  const sequence = parseOrder(order, Number(pageCount));
  const { PDFDocument } = await pdfLibrary(); const output = await PDFDocument.create(); await copyPages(source, output, sequence);
  const bytes = await pdfBytes(output);
  return { text: `تم إعادة ترتيب ${sequence.length} صفحات.`, pages: output.getPageCount(), order: sequence };
}

async function processFile(file, { order }) {
  const source = await loadPdf(file); const sequence = parseOrder(order, source.getPageCount());
  const { PDFDocument } = await pdfLibrary(); const output = await PDFDocument.create(); await copyPages(source, output, sequence);
  const bytes = await pdfBytes(output);
  return { blob: pdfBlob(bytes), filename: 'shathaya-reordered.pdf', text: `تم إعادة ترتيب ${sequence.length} صفحات.` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'pdf-reorder', accept: '.pdf,application/pdf', maxSize: 50 * 1024 * 1024,
      fileLabel: 'ملف PDF', fields: [{ type: 'input', id: 'order', label: 'ترتيب الصفحات', value: '2,1,3', dir: 'ltr' }],
      run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
