import { mountTextTool } from '../core/tool-ui.js';

const NAMED = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function run({ text, mode = 'encode', named = true }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  if (mode === 'encode') {
    return [...text].map((char) => {
      if (NAMED[char] && named) return NAMED[char];
      const code = char.codePointAt(0);
      if (code > 126) return '&#' + code + ';';
      return char;
    }).join('');
  }
  return text.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, body) => {
    if (body[0] === '#') {
      const code = body[1] === 'x' || body[1] === 'X' ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    const reverse = Object.fromEntries(Object.entries(NAMED).map(([k, v]) => [v, k]));
    return reverse['&' + body + ';'] ?? match;
  });
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'html-entities', run, inputDir: 'ltr', outputDir: 'ltr',
      fields: [
        {
          type: 'select', id: 'mode', label: 'العملية', value: 'encode',
          options: [{ value: 'encode', label: 'ترميز' }, { value: 'decode', label: 'فك' }],
        },
        { type: 'checkbox', id: 'named', label: 'استخدام كيانات مسماة حيث أمكن' },
      ],
    });
  },
};
