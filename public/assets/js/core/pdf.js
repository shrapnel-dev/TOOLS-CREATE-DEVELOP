import { loadVendor } from './vendor.js';

export async function pdfLibrary() {
  return loadVendor('pdf');
}

export async function toBytes(input) {
  if (input instanceof Uint8Array) return input;
  if (input instanceof ArrayBuffer) return new Uint8Array(input);
  if (Array.isArray(input)) return new Uint8Array(input);
  if (input && typeof input.arrayBuffer === 'function') return new Uint8Array(await input.arrayBuffer());
  throw new Error('بيانات PDF غير صالحة.');
}

export async function blankPdf(pageCount = 1) {
  const { PDFDocument } = await pdfLibrary();
  const count = Number(pageCount);
  if (!Number.isInteger(count) || count < 1 || count > 1000) throw new Error('عدد الصفحات يجب أن يكون بين 1 و 1000.');
  const pdf = await PDFDocument.create();
  for (let index = 0; index < count; index += 1) pdf.addPage([595.28, 841.89]);
  return pdf;
}

export async function loadPdf(input) {
  const { PDFDocument } = await pdfLibrary();
  const bytes = await toBytes(input);
  try {
    return await PDFDocument.load(bytes, { ignoreEncryption: true });
  } catch (error) {
    throw new Error('الملف ليس PDF صالحاً أو هو محمي بكلمة مرور.');
  }
}

export async function pdfBytes(pdf) {
  return pdf.save();
}

export function parseRanges(value, pageCount) {
  const text = String(value || '').trim();
  if (!text) throw new Error('أدخل صفحات أو نطاقات مثل 1,3-5.');
  const pages = new Set();
  for (const part of text.split(',').map((item) => item.trim()).filter(Boolean)) {
    const match = /^(\d+)(?:-(\d+))?$/.exec(part);
    if (!match) throw new Error(`النطاق ${part} غير صالح.`);
    const start = Number(match[1]);
    const end = Number(match[2] || match[1]);
    if (start < 1 || end < start || end > pageCount) throw new Error(`الصفحات يجب أن تكون بين 1 و ${pageCount}.`);
    for (let page = start; page <= end; page += 1) pages.add(page);
  }
  if (!pages.size) throw new Error('لم يتم تحديد صفحات.');
  return [...pages].sort((a, b) => a - b);
}

export function parseOrder(value, pageCount) {
  const text = String(value || '').trim();
  if (!text) throw new Error('أدخل ترتيب الصفحات.');
  const pages = text.split(',').map((item) => Number(item.trim()));
  if (pages.some((page) => !Number.isInteger(page) || page < 1 || page > pageCount)) throw new Error(`الترتيب يجب أن يحوي صفحات بين 1 و ${pageCount}.`);
  if (pages.length !== pageCount || new Set(pages).size !== pageCount) throw new Error(`أدخل ترتيباً يحوي كل الصفحات ${pageCount} مرة واحدة.`);
  return pages;
}

export function pdfBlob(bytes) {
  return new Blob([bytes], { type: 'application/pdf' });
}

export async function copyPages(source, target, pages) {
  const copied = await target.copyPages(source, pages.map((page) => page - 1));
  for (const page of copied) target.addPage(page);
}
