import { mountFileTool } from '../core/file-ui.js';
import { loadPdf, pdfBytes, copyPages } from '../core/pdf.js';
import { pdfLibrary } from '../core/pdf.js';
import { loadVendor } from '../core/vendor.js';
import { parseRanges } from '../core/pdf.js';

export async function run({ pageCount = 5, ranges = '1-2,3-5' }) {
  const list = String(ranges).split(',').map((item) => item.trim()).filter(Boolean);
  if (list.length < 2) throw new Error('حدد نطاقين على الأقل لإنشاء ملفين.');
  const source = await blankForTest(pageCount);
  const counts = list.map((range) => parseRanges(range, Number(pageCount)).length);
  return { text: `سيتم إنشاء ${list.length} ملفات بعدد صفحات ${counts.join('، ')}.`, files: list.length, pages: counts };
}

async function blankForTest(count) {
  const { blankPdf } = await import('../core/pdf.js');
  return blankPdf(count);
}

async function processFile(file, { ranges }) {
  const source = await loadPdf(file);
  const list = String(ranges).split(',').map((item) => item.trim()).filter(Boolean);
  if (list.length < 2) throw new Error('حدد نطاقين على الأقل.');
  const JSZip = await loadVendor('zip');
  const zip = new JSZip();
  const counts = [];
  for (let index = 0; index < list.length; index += 1) {
    const pages = parseRanges(list[index], source.getPageCount());
    const { PDFDocument } = await pdfLibrary();
    const output = await PDFDocument.create();
    await copyPages(source, output, pages);
    zip.file(`shathaya-part-${index + 1}.pdf`, await pdfBytes(output));
    counts.push(pages.length);
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  return { blob, filename: 'shathaya-split.zip', text: `تم إنشاء ${list.length} ملفات: ${counts.join('، ')} صفحة.` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'pdf-split', accept: '.pdf,application/pdf', maxSize: 50 * 1024 * 1024,
      fileLabel: 'ملف PDF', fields: [{ type: 'input', id: 'ranges', label: 'نطاقات مفصولة بفواصل', value: '1-2,3-5', dir: 'ltr' }],
      run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
