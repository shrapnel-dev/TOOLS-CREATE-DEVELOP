import { mountTextTool } from '../core/tool-ui.js';

const MORSE = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---',
  K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-',
  U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
  0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.',
  '.': '.-.-.-', ',': '--..--', '?': '..--..', '!': '-.-.--',
};
const REVERSE = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));
const AR_TO_LATIN = { 'ا': 'A', 'أ': 'A', 'إ': 'A', 'آ': 'A', 'ب': 'B', 'ت': 'T', 'ة': 'T', 'ث': 'V', 'ج': 'G', 'ح': 'H', 'خ': 'K', 'د': 'D', 'ذ': 'Z', 'ر': 'R', 'ز': 'Z', 'س': 'S', 'ش': 'X', 'ص': 'S', 'ض': 'D', 'ط': 'T', 'ظ': 'Z', 'ع': 'A', 'غ': 'G', 'ف': 'F', 'ق': 'Q', 'ك': 'K', 'ل': 'L', 'م': 'M', 'ن': 'N', 'ه': 'H', 'و': 'W', 'ي': 'Y', 'ى': 'Y', 'ؤ': 'W', 'ئ': 'Y' };

export function run({ text, mode = 'encode' }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  if (mode === 'encode') {
    const latin = [...text].map((c) => AR_TO_LATIN[c] || c.toUpperCase());
    return latin.map((c) => (c === ' ' ? '/' : MORSE[c] || '')).filter(Boolean).join(' ');
  }
  const letters = text.trim().split(/\s+/).map((code) => (code === '/' ? ' ' : REVERSE[code] || '?'));
  return letters.join('');
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'morse-code', run, inputDir: 'ltr', outputDir: 'ltr',
      fields: [{
        type: 'select', id: 'mode', label: 'العملية', value: 'encode',
        options: [{ value: 'encode', label: 'نص → مورس' }, { value: 'decode', label: 'مورس → نص لاتيني' }],
      }],
    });
  },
};
