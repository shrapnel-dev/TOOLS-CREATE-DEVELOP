import { el, input, textArea } from '../core/ui.js';

export function run({ action = 'add', notes = [], note = null }) {
  const list = Array.isArray(notes) ? notes.map((item) => ({ ...item })) : [];
  if (action === 'add') {
    if (!note || !String(note.text || '').trim()) throw new Error('نص الملاحظة فارغ.');
    list.push({ id: note.id || globalThis.crypto?.randomUUID?.() || String(Date.now()), text: String(note.text).trim(), color: note.color || '#FFF3CD', x: Number(note.x) || 0, y: Number(note.y) || 0 });
  } else if (action === 'delete') {
    const index = list.findIndex((item) => item.id === note?.id);
    if (index < 0) throw new Error('الملاحظة غير موجودة.');
    list.splice(index, 1);
  } else throw new Error('عملية الملاحظات غير معروفة.');
  return { notes: list, text: list.map((item) => item.text).join('\n\n'), count: list.length };
}

export default {
  mount(root, ctx) {
    const key = 'sl:sticky-notes';
    let notes = ctx.store.read(key, []);
    if (!Array.isArray(notes)) notes = [];
    const area = textArea({ id: 'sticky-text', label: 'ملاحظة جديدة', rows: 3 });
    const textarea = area.querySelector('textarea');
    const color = input({ id: 'sticky-color', label: 'اللون HEX', value: '#FFF3CD' }).querySelector('input');
    const add = el('button', { type: 'button', class: 'btn btn-primary', text: 'إضافة ملاحظة' });
    const board = el('div', { class: 'sticky-board' });
    const save = () => ctx.store.write(key, notes);
    const render = () => {
      board.replaceChildren();
      for (const note of notes) {
        const card = el('article', { class: 'sticky-note', style: `background:${note.color};inset-inline-start:${note.x}px;top:${note.y}px` }, el('p', { text: note.text }));
        const remove = el('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'حذف' });
        remove.addEventListener('click', () => { notes = run({ action: 'delete', notes, note }).notes; save(); render(); });
        card.appendChild(remove); board.appendChild(card);
      }
    };
    add.addEventListener('click', () => {
      try { notes = run({ action: 'add', notes, note: { text: textarea.value, color: color.value } }).notes; textarea.value = ''; save(); render(); ctx.recordUsage(); }
      catch (error) { ctx.toast(error.message, 'error'); }
    });
    root.append(area, color.parentElement, add, board); render();
  },
};
