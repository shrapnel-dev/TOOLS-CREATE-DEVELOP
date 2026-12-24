import { mountTextTool } from '../core/tool-ui.js';

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function run({ title, description = '', url = '' }) {
  if (!title || !title.trim()) throw new Error('أدخل عنوان البطاقة أولاً.');
  const host = url ? escapeHtml(url.replace(/^https?:\/\//, '').split('/')[0]) : 'example.com';
  const html = `<div class="og-card" style="max-width:520px;border:1px solid #E3E6EA;border-radius:12px;overflow:hidden;font-family:sans-serif">\n  <div style="height:180px;background:#E2F2EE;display:flex;align-items:center;justify-content:center;color:#0E7C66;font-size:48px">SHATHAYA</div>\n  <div style="padding:16px">\n    <div style="font-size:12px;color:#5A6270">${host}</div>\n    <div style="font-size:20px;font-weight:700;margin:4px 0">${escapeHtml(title)}</div>\n    <div style="font-size:14px;color:#5A6270">${escapeHtml(description)}</div>\n  </div>\n</div>`;
  return { text: html, html, valid: html.includes('og-card') && !html.includes('<script') };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'og-preview', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'معاين', swapFrom: false,
      textLabel: 'عنوان البطاقة',
      fields: [
        { type: 'input', id: 'description', label: 'الوصف' },
        { type: 'input', id: 'url', label: 'الرابط' },
      ],
    });
  },
};
