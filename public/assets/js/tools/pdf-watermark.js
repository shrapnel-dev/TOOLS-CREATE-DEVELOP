import { mountFileTool } from '../core/file-ui.js';
import { pdfLibrary, blankPdf, loadPdf, pdfBytes, pdfBlob } from '../core/pdf.js';

async function addWatermark(pdf, text, opacity) {
  if (!String(text || '').trim()) throw new Error('أدخل نص العلامة المائية.');
  const alpha = Number(opacity); if (alpha < 0 || alpha > 1) throw new Error('الشفافية يجب أن تكون بين 0 و 1.');
  const { StandardFonts, rgb, degrees } = await pdfLibrary(); const font = await pdf.embedFont(StandardFonts.HelveticaBold);
  for (const page of pdf.getPages()) {
    page.drawText(text, { x: 70, y: page.getHeight() / 2, size: 42, font, color: rgb(0.4, 0.4, 0.4), opacity: alpha, rotate: degrees(35) });
  }
}

export async function run({ pageCount = 2, text = 'CONFIDENTIAL', opacity = 0.3 }) {
  const pdf = await blankPdf(pageCount); await addWatermark(pdf, text, opacity);
  const bytes = await pdfBytes(pdf);
  return { text: `تمت إضافة العلامة المائية إلى ${pdf.getPageCount()} صفحات.`, pages: pdf.getPageCount(), opacity: Number(opacity) };
}

async function processFile(file, options) {
  const pdf = await loadPdf(file); await addWatermark(pdf, options.text, options.opacity);
  const bytes = await pdfBytes(pdf);
  return { blob: pdfBlob(bytes), filename: 'shathaya-watermarked.pdf', text: `تمت إضافة العلامة المائية إلى ${pdf.getPageCount()} صفحات.` };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'pdf-watermark', accept: '.pdf,application/pdf', maxSize: 50 * 1024 * 1024,
      fileLabel: 'ملف PDF', fields: [{ type: 'input', id: 'text', label: 'نص العلامة المائية', value: 'CONFIDENTIAL' }, { type: 'input', id: 'opacity', label: 'الشفافية', inputType: 'number', value: 0.3 }],
      run: ({ file, ...options }) => processFile(file, options),
    });
  },
};
