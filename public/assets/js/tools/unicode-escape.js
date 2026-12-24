import { mountTextTool } from '../core/tool-ui.js';

export function run({ text, mode = 'encode' }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  if (mode === 'encode') {
    return [...text].map((char) => {
      const cp = char.codePointAt(0);
      if (cp < 128) return char;
      if (cp > 0xFFFF) {
        const v = cp - 0x10000;
        const high = 0xD800 + (v >> 10);
        const low = 0xDC00 + (v & 0x3FF);
        return '\\u' + high.toString(16).padStart(4, '0') + '\\u' + low.toString(16).padStart(4, '0');
      }
      return '\\u' + cp.toString(16).padStart(4, '0');
    }).join('');
  }
  return text.replace(/\\u([0-9a-fA-F]{4})/g, (m, hex) => String.fromCharCode(parseInt(hex, 16)));
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'unicode-escape', run, inputDir: 'ltr', outputDir: 'ltr',
      fields: [{
        type: 'select', id: 'mode', label: 'العملية', value: 'encode',
        options: [{ value: 'encode', label: 'هروب Unicode' }, { value: 'decode', label: 'إلغاء الهروب' }],
      }],
    });
  },
};
