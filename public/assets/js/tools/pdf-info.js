import { mountFileTool } from '../core/file-ui.js';
import { blankPdf, loadPdf, pdfBytes } from '../core/pdf.js';

export async function run({ pageCount = 3, title = 'SHATHAYA', author = 'SHATHAYA LABS' }) {
  const pdf = await blankPdf(pageCount); pdf.setTitle(title); pdf.setAuthor(author);
  const bytes = await pdfBytes(pdf);
  return { text: `عدد الصفحات: ${pdf.getPageCount()}\nالعنوان: ${title}\nالمؤلف: ${author}\nالحجم: ${bytes.length} بايت`, pages: pdf.getPageCount(), title, bytesLength: bytes.length };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'pdf-info', accept: '.pdf,application/pdf', maxSize: 50 * 1024 * 1024,
      fileLabel: 'ملف PDF', run: async ({ file }) => {
        const pdf = await loadPdf(file);
        return { text: `عدد الصفحات: ${pdf.getPageCount()}\nالعنوان: ${pdf.getTitle() || '—'}\nالمؤلف: ${pdf.getAuthor() || '—'}\nالحجم: ${file.size} بايت`, pages: pdf.getPageCount(), title: pdf.getTitle() || '', bytesLength: file.size };
      },
    });
  },
};
