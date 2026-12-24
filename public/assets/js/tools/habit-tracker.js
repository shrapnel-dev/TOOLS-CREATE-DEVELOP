import { el, input } from '../core/ui.js';

export function run({ action = 'add', habits = [], habit = null, date = '2024-01-01' }) {
  const list = Array.isArray(habits) ? habits.map((item) => ({ ...item, days: [...(item.days || [])] })) : [];
  if (action === 'add') {
    if (!habit || !String(habit.name || '').trim()) throw new Error('اسم العادة فارغ.');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('التاريخ يجب أن يكون YYYY-MM-DD.');
    list.push({ id: habit.id || globalThis.crypto?.randomUUID?.() || String(Date.now()), name: String(habit.name).trim(), days: [] });
  } else if (action === 'toggle') {
    const item = list.find((entry) => entry.id === habit?.id);
    if (!item) throw new Error('العادة غير موجودة.');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('التاريخ غير صالح.');
    item.days = item.days.includes(date) ? item.days.filter((day) => day !== date) : [...item.days, date];
  } else if (action === 'delete') {
    const index = list.findIndex((entry) => entry.id === habit?.id);
    if (index < 0) throw new Error('العادة غير موجودة.');
    list.splice(index, 1);
  } else throw new Error('عملية العادات غير معروفة.');
  return { habits: list, text: list.map((item) => `${item.name}: ${item.days.length} أيام`).join('\n'), count: list.length };
}

export default {
  mount(root, ctx) {
    const key = 'sl:habit-tracker';
    let habits = ctx.store.read(key, []);
    if (!Array.isArray(habits)) habits = [];
    const name = input({ id: 'habit-name', label: 'العادة الجديدة', type: 'text' }).querySelector('input');
    const add = el('button', { type: 'button', class: 'btn btn-primary', text: 'إضافة' });
    const board = el('div', { class: 'habit-board' });
    const save = () => ctx.store.write(key, habits);
    const render = () => {
      board.replaceChildren();
      const days = Array.from({ length: 30 }, (_, index) => {
        const date = new Date(); date.setDate(date.getDate() - (29 - index)); return date.toISOString().slice(0, 10);
      });
      for (const habit of habits) {
        const row = el('div', { class: 'habit-row' }, el('strong', { text: habit.name }));
        for (const day of days) {
          const box = el('button', { type: 'button', class: habit.days.includes(day) ? 'day active' : 'day', title: day, text: day.slice(-2), 'aria-pressed': habit.days.includes(day) });
          box.addEventListener('click', () => { habits = run({ action: 'toggle', habits, habit, date: day }).habits; save(); render(); });
          row.appendChild(box);
        }
        board.appendChild(row);
      }
    };
    add.addEventListener('click', () => {
      try { habits = run({ action: 'add', habits, habit: { name: name.value }, date: new Date().toISOString().slice(0, 10) }).habits; name.value = ''; save(); render(); ctx.recordUsage(); }
      catch (error) { ctx.toast(error.message, 'error'); }
    });
    root.append(name.parentElement, add, board); render();
  },
};
