import { mountFileTool } from '../core/file-ui.js';
import { pdfLibrary, blankPdf, loadPdf, pdfBytes, pdfBlob, parseRanges } from '../core/pdf.js';

export async function run({ pageCount = 3, pages = '1-2', degrees = 90 }) {
  const angle = Number(degrees);
  if (![90, 180, 270].includes(angle)) throw new Error('الزاوية يجب أن تكون 90 أو 180 أو 270.');
  const pdf = await blankPdf(pageCount); const selected = parseRanges(pages, Number(pageCount));
  const { degrees: rotation } = await pdfLibrary();
  for (const page of selected) pdf.getPage(page - 1).setRotation(rotation(angle));
  const bytes = await pdfBytes(pdf);
  return { text: `تم تدوير ${selected.length} صفحات بزاوية ${angle}°.`, pages: selected.length, degrees: angle };
}

async function processFile(file, options) {
  const pdf = await loadPdf(file); const selected = parseRanges(options.pages, pdf.getPageCount()); const angle = Number(options.degrees);
  if (![90, 180, 270].includes(angle)) throw new Error('الزاوية غير مدعومة.');
  const { degrees: rotation } = await pdfLibrary();
  for (const page of selected) pdf.getPage(page - 1).setRotation(rotation(angle));
  const bytes = await pdfBytes(pdf);
  return { blob: pdfBlob(bytes), filename: 'shathaya-rotated.pdf', text: `تم تدوير ${selected.length} صفحات.` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'pdf-rotate', accept: '.pdf,application/pdf', maxSize: 50 * 1024 * 1024,
      fileLabel: 'ملف PDF', fields: [
        { type: 'input', id: 'pages', label: 'الصفحات', value: '1-2', dir: 'ltr' },
        { type: 'select', id: 'degrees', label: 'الزاوية', value: 90, options: [90,180,270].map((value) => ({ value, label: `${value}°` })) },
      ], run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
