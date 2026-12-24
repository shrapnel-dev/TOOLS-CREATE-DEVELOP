import { el, input, select } from '../core/ui.js';

export function run({ action = 'add', expenses = [], expense = null }) {
  const list = Array.isArray(expenses) ? expenses.map((item) => ({ ...item })) : [];
  if (action === 'add') {
    if (!expense || !String(expense.name || '').trim() || !Number.isFinite(Number(expense.amount)) || Number(expense.amount) <= 0) throw new Error('أدخل اسم مصروف ومبلغاً أكبر من صفر.');
    list.push({ id: expense.id || globalThis.crypto?.randomUUID?.() || String(Date.now()), name: String(expense.name).trim(), amount: Number(expense.amount), category: expense.category || 'أخرى', date: expense.date || new Date().toISOString().slice(0, 10) });
  } else if (action === 'delete') {
    const index = list.findIndex((item) => item.id === expense?.id);
    if (index < 0) throw new Error('المصروف غير موجود.');
    list.splice(index, 1);
  } else throw new Error('عملية المصاريف غير معروفة.');
  const total = list.reduce((sum, item) => sum + Number(item.amount), 0);
  return { expenses: list, total, text: list.map((item) => `${item.date} ${item.name}: ${item.amount}`).join('\n') + `\nالإجمالي: ${total}` };
}

export default {
  mount(root, ctx) {
    const key = 'sl:expense-tracker';
    let expenses = ctx.store.read(key, []);
    if (!Array.isArray(expenses)) expenses = [];
    const name = input({ id: 'expense-name', label: 'البيان', type: 'text' }).querySelector('input');
    const amount = input({ id: 'expense-amount', label: 'المبلغ', type: 'number' }).querySelector('input');
    const category = select({ id: 'expense-category', label: 'الفئة', value: 'طعام', options: ['طعام','مواصلات','فواتير','أخرى'].map((value) => ({ value, label: value })) }).querySelector('select');
    const add = el('button', { type: 'button', class: 'btn btn-primary', text: 'إضافة مصروف' });
    const list = el('ul', { class: 'expense-list' });
    const total = el('p', { class: 'page-sub', 'aria-live': 'polite' });
    const save = () => ctx.store.write(key, expenses);
    const render = () => {
      list.replaceChildren();
      for (const expense of expenses) {
        const remove = el('button', { type: 'button', class: 'btn btn-ghost btn-sm', text: 'حذف' });
        remove.addEventListener('click', () => { expenses = run({ action: 'delete', expenses, expense }).expenses; save(); render(); });
        list.appendChild(el('li', {}, el('span', { text: `${expense.date} — ${expense.name} (${expense.category}): ${expense.amount}` }), remove));
      }
      total.textContent = `الإجمالي: ${expenses.reduce((sum, item) => sum + Number(item.amount), 0).toFixed(2)}`;
    };
    add.addEventListener('click', () => {
      try { expenses = run({ action: 'add', expenses, expense: { name: name.value, amount: amount.value, category: category.value } }).expenses; name.value = ''; amount.value = ''; save(); render(); ctx.recordUsage(); }
      catch (error) { ctx.toast(error.message, 'error'); }
    });
    root.append(name.parentElement, amount.parentElement, category.parentElement, add, list, total); render();
  },
};
