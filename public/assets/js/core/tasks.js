import { el, input } from './ui.js';

export function taskRun({ action = 'add', text = '', items = [], id = null }) {
  const list = Array.isArray(items) ? items.map((item) => ({ ...item })) : [];
  if (action === 'add') {
    if (!String(text).trim()) throw new Error('أدخل نص المهمة أولاً.');
    list.push({ id: id || globalThis.crypto?.randomUUID?.() || String(Date.now()), text: String(text).trim(), done: false });
  } else if (action === 'toggle') {
    const item = list.find((entry) => entry.id === id);
    if (!item) throw new Error('المهمة غير موجودة.');
    item.done = !item.done;
  } else if (action === 'delete') {
    const index = list.findIndex((entry) => entry.id === id);
    if (index < 0) throw new Error('المهمة غير موجودة.');
    list.splice(index, 1);
  } else if (action === 'clear') {
    return { items: [], text: '', count: 0, completed: 0 };
  } else throw new Error('عملية المهام غير معروفة.');
  const completed = list.filter((item) => item.done).length;
  return { items: list, text: list.map((item) => `${item.done ? '[x]' : '[ ]'} ${item.text}`).join('\n'), count: list.length, completed };
}

export function mountTaskTool(root, ctx, { slug, storageKey, label }) {
  let items = ctx.store.read(storageKey, []);
  if (!Array.isArray(items)) items = [];
  const list = el('ul', { class: 'task-list' });
  const message = el('p', { class: 'page-sub', 'aria-live': 'polite' });
  const field = input({ id: `${slug}-text`, label, type: 'text' });
  const textInput = field.querySelector('input');
  const add = el('button', { type: 'button', class: 'btn btn-primary', text: 'إضافة' });
  const save = () => ctx.store.write(storageKey, items);
  const render = () => {
    list.replaceChildren();
    for (const item of items) {
      const check = el('input', { type: 'checkbox', 'aria-label': `إتمام ${item.text}` });
      check.checked = item.done;
      check.addEventListener('change', () => { items = taskRun({ action: 'toggle', items, id: item.id }).items; save(); render(); });
      const remove = el('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'حذف' });
      remove.addEventListener('click', () => { items = taskRun({ action: 'delete', items, id: item.id }).items; save(); render(); });
      list.appendChild(el('li', { class: item.done ? 'task done' : 'task' }, check, el('span', { text: item.text }), remove));
    }
    message.textContent = `${items.length} مهمة، ${items.filter((item) => item.done).length} مكتملة`;
  };
  add.addEventListener('click', () => {
    try { items = taskRun({ action: 'add', text: textInput.value, items }).items; textInput.value = ''; save(); render(); ctx.recordUsage(); }
    catch (error) { message.textContent = error.message; }
  });
  root.append(field, add, list, message);
  render();
}
