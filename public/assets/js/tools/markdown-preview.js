import { renderMarkdown } from '../core/markdown.js';
import { el, copyButton, downloadText } from '../core/ui.js';

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل نص Markdown أولاً.');
  return { text: renderMarkdown(text) };
}

export default {
  mount(root, ctx) {
    const area = el('textarea', { class: 'textarea', id: 'md-input', rows: 10, placeholder: 'اكتب Markdown هنا…' });
    const preview = el('div', { class: 'md-preview prose', 'aria-live': 'polite' });
    let recorded = false;
    const update = () => {
      preview.innerHTML = renderMarkdown(area.value);
      if (!recorded && area.value.trim()) {
        recorded = true;
        ctx.recordUsage();
      }
    };
    area.addEventListener('input', update);
    root.append(
      el('div', { class: 'field' }, el('label', { htmlFor: 'md-input', text: 'Markdown' }), area),
      el('div', { class: 'tool-actions' },
        copyButton(() => renderMarkdown(area.value), 'نسخ HTML'),
        el('button', {
          type: 'button', class: 'btn btn-secondary', text: 'تنزيل HTML',
          onclick: () => downloadText(ctx.downloadName('markdown', 'html'), renderMarkdown(area.value), 'text/html;charset=utf-8'),
        }),
      ),
      el('h2', { text: 'المعاينة' }),
      preview,
    );
    update();
  },
};
