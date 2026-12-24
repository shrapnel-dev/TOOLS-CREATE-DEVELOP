import { mountTextTool } from '../core/tool-ui.js';

export function run({ text = 'favicon.ico, icon-192.png, icon-512.png' }) {
  if (!text || !text.trim()) throw new Error('أدخل أسماء ملفات الأيقونات مفصولة بفواصل.');
  const files = text.split(',').map((f) => f.trim()).filter(Boolean);
  const tags = files.map((file) => {
    const sizeMatch = /(\d{2,3})/.exec(file);
    const size = sizeMatch ? sizeMatch[1] : 'any';
    const type = file.endsWith('.svg') ? 'image/svg+xml' : file.endsWith('.png') ? 'image/png' : 'image/x-icon';
    return `<link rel="icon" type="${type}" sizes="${size}" href="/${escape(file)}">`;
  });
  return { text: tags.join('\n'), tags, count: tags.length };
}

function escape(value) {
  return value.replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'favicon-snippet', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'ملفات الأيقونات (مفصولة بفواصل)',
    });
  },
};
