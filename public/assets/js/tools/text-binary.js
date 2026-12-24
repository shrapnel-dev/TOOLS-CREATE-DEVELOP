import { mountTextTool } from '../core/tool-ui.js';

export function run({ text, mode = 'encode', format = 'bits' }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  const encoder = new TextEncoder();
  if (mode === 'encode') {
    const bytes = encoder.encode(text);
    if (format === 'hex') return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join(' ');
    if (format === 'octal') return [...bytes].map((b) => b.toString(8).padStart(3, '0')).join(' ');
    return [...bytes].map((b) => b.toString(2).padStart(8, '0')).join(' ');
  }
  const parts = text.trim().split(/\s+/);
  const base = format === 'hex' ? 16 : format === 'octal' ? 8 : 2;
  const bytes = parts.map((p) => parseInt(p, base));
  if (bytes.some((b) => !Number.isInteger(b) || b < 0 || b > 255)) {
    throw new Error('قيم ثنائية/ثمانية/ست عشرية غير صالحة.');
  }
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(bytes));
  } catch {
    throw new Error('البايتات لا تشكل UTF-8 صحيحاً.');
  }
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'text-binary', run, inputDir: 'ltr', outputDir: 'ltr',
      fields: [
        {
          type: 'select', id: 'mode', label: 'العملية', value: 'encode',
          options: [{ value: 'encode', label: 'نص → أرقام' }, { value: 'decode', label: 'أرقام → نص' }],
        },
        {
          type: 'select', id: 'format', label: 'النظام', value: 'bits',
          options: [{ value: 'bits', label: 'ثنائي' }, { value: 'octal', label: 'ثماني' }, { value: 'hex', label: 'ست عشري' }],
        },
      ],
    });
  },
};
