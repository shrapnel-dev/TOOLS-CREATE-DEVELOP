import { mountTextTool } from '../core/tool-ui.js';

function escapeAttr(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function run({ title, description = '', url = '', image = '' }) {
  if (!title || !title.trim()) throw new Error('أدخل عنوان الصفحة أولاً.');
  const tags = [
    `<title>${escapeAttr(title)}</title>`,
    `<meta name="description" content="${escapeAttr(description)}">`,
    `<meta property="og:title" content="${escapeAttr(title)}">`,
    `<meta property="og:description" content="${escapeAttr(description)}">`,
    url ? `<meta property="og:url" content="${escapeAttr(url)}">` : null,
    image ? `<meta property="og:image" content="${escapeAttr(image)}">` : null,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeAttr(title)}">`,
  ].filter(Boolean);
  const output = tags.join('\n');
  const safe = !/<script|<img/i.test(output);
  return { text: output, tags, count: tags.length, safe };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'meta-tags-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'عنوان الصفحة',
      fields: [
        { type: 'input', id: 'description', label: 'الوصف' },
        { type: 'input', id: 'url', label: 'الرابط' },
        { type: 'input', id: 'image', label: 'صورة OG' },
      ],
    });
  },
};
