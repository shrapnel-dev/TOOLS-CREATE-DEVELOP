import { mountTextTool } from '../core/tool-ui.js';

export function run({ text, mode = 'format' }) {
  if (!text || !text.trim()) throw new Error('أدخل كود CSS أولاً.');
  if (mode === 'minify') {
    const minified = text
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\s+/g, ' ')
      .replace(/\s*([{}:;,>+~])\s*/g, '$1')
      .replace(/;}/g, '}')
      .trim();
    return {
      text: minified,
      originalSize: text.length,
      newSize: minified.length,
      savedPercent: text.length ? Math.round((1 - minified.length / text.length) * 100) : 0,
    };
  }
  const formatted = text
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m)
    .replace(/\s*([{};])\s*/g, '$1\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => (l === '}' ? l : l));
  let depth = 0;
  const lines = formatted.map((line) => {
    if (line === '}') depth = Math.max(0, depth - 1);
    const braceLine = line.endsWith('{') ? line.replace(/\s*{$/, ' {') : line;
    const declaration = !braceLine.endsWith('{') && braceLine.includes(':') ? braceLine.replace(/:\s*/g, ': ') : braceLine;
    const out = '  '.repeat(depth) + declaration;
    if (braceLine.endsWith('{')) depth++;
    return out;
  });
  return lines.join('\n');
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'css-format-minify', run, inputDir: 'ltr', outputDir: 'ltr',
      fields: [{
        type: 'select', id: 'mode', label: 'العملية', value: 'format',
        options: [{ value: 'format', label: 'تنسيق' }, { value: 'minify', label: 'تصغير + تقرير حجم' }],
      }],
    });
  },
};
