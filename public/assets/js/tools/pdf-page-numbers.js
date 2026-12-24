import { mountFileTool } from '../core/file-ui.js';
import { pdfLibrary, blankPdf, loadPdf, pdfBytes, pdfBlob } from '../core/pdf.js';

function coordinates(position, width, height) {
  const values = {
    'bottom-left': [36, 28], 'bottom-center': [width / 2, 28], 'bottom-right': [width - 36, 28],
    'top-left': [36, height - 36], 'top-center': [width / 2, height - 36], 'top-right': [width - 36, height - 36],
  };
  if (!values[position]) throw new Error('موضع ترقيم الصفحات غير مدعوم.');
  return values[position];
}

async function addNumbers(pdf, start, position) {
  const { StandardFonts } = await pdfLibrary(); const font = await pdf.embedFont(StandardFonts.Helvetica);
  pdf.getPages().forEach((page, index) => {
    const [x, y] = coordinates(position, page.getWidth(), page.getHeight());
    page.drawText(String(start + index), { x, y, size: 12, font, color: undefined });
  });
}

export async function run({ pageCount = 3, start = 1, position = 'bottom-center' }) {
  const first = Number(start);
  if (!Number.isInteger(first) || first < 0) throw new Error('رقم البداية يجب أن يكون عدداً غير سالب.');
  const pdf = await blankPdf(pageCount); await addNumbers(pdf, first, position);
  const bytes = await pdfBytes(pdf);
  return { text: `تمت إضافة أرقام ${pdf.getPageCount()} صفحات تبدأ من ${first}.`, pages: pdf.getPageCount(), start: first };
}

async function processFile(file, options) {
  const pdf = await loadPdf(file); await addNumbers(pdf, Number(options.start), options.position);
  const bytes = await pdfBytes(pdf);
  return { blob: pdfBlob(bytes), filename: 'shathaya-numbered.pdf', text: `تمت إضافة أرقام ${pdf.getPageCount()} صفحات.` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'pdf-page-numbers', accept: '.pdf,application/pdf', maxSize: 50 * 1024 * 1024,
      fileLabel: 'ملف PDF', fields: [
        { type: 'input', id: 'start', label: 'رقم البداية', inputType: 'number', value: 1 },
        { type: 'select', id: 'position', label: 'الموضع', value: 'bottom-center', options: ['bottom-left','bottom-center','bottom-right','top-left','top-center','top-right'].map((value) => ({ value, label: value })) },
      ], run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
