import { el, textArea, copyButton, downloadText } from '../core/ui.js';

export function run({ text = '' }) {
  if (!String(text).trim()) throw new Error('اكتب ملاحظة أولاً.');
  return { text, words: String(text).trim().split(/\s+/).length, saved: true };
}

export default {
  mount(root, ctx) {
    const key = 'sl:quick-notes';
    const area = textArea({ id: 'quick-notes-text', label: 'ملاحظتك', rows: 10 });
    const textarea = area.querySelector('textarea');
    textarea.value = ctx.store.read(key, '');
    const status = el('p', { class: 'page-sub', 'aria-live': 'polite', text: 'يُحفظ محلياً تلقائياً.' });
    let timer;
    textarea.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        ctx.store.write(key, textarea.value);
        status.textContent = `تم الحفظ محلياً ${new Date().toLocaleTimeString('ar')}`;
      }, 1000);
    });
    const copy = copyButton(() => textarea.value, 'نسخ');
    const download = el('button', { type: 'button', class: 'btn btn-secondary', text: 'تنزيل TXT' });
    download.addEventListener('click', () => downloadText('shathaya-note.txt', textarea.value));
    root.append(area, status, el('div', { class: 'tool-actions' }, copy, download));
  },
};
