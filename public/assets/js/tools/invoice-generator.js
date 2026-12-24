import { mountFileTool } from '../core/file-ui.js';

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function parseItems(input) {
  if (Array.isArray(input)) return input;
  return String(input || '').split('\n').map((line) => line.trim()).filter(Boolean).map((line) => {
    const [name, quantity, price] = line.split('|').map((part) => part.trim());
    return { name, quantity: Number(quantity), price: Number(price) };
  });
}

export function run({ items = '', currency = 'SAR', tax = 15, discount = 0 }) {
  const list = parseItems(items);
  if (!list.length || list.some((item) => !item.name || !Number.isFinite(Number(item.quantity)) || !Number.isFinite(Number(item.price)) || Number(item.quantity) <= 0 || Number(item.price) < 0)) throw new Error('كل بند تحتاج اسم وكمية وسعر صحيحين (format: name|quantity|price).');
  const subtotal = list.reduce((sum, item) => sum + Number(item.quantity) * Number(item.price), 0);
  const discountValue = subtotal * Math.max(0, Math.min(100, Number(discount))) / 100;
  const taxable = subtotal - discountValue;
  const taxValue = taxable * Math.max(0, Number(tax)) / 100;
  const total = taxable + taxValue;
  const rows = list.map((item) => `<tr><td>${escapeHtml(item.name)}</td><td>${Number(item.quantity)}</td><td>${Number(item.price).toFixed(2)}</td><td>${(Number(item.quantity) * Number(item.price)).toFixed(2)}</td></tr>`).join('');
  const html = `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>فاتورة SHATHAYA</title><style>body{font-family:Arial,sans-serif;max-width:800px;margin:40px auto}table{width:100%;border-collapse:collapse}td,th{border:1px solid #ddd;padding:8px;text-align:right}.total{font-size:20px;font-weight:bold}</style><h1>فاتورة SHATHAYA LABS</h1><table><thead><tr><th>البند</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr></thead><tbody>${rows}</tbody></table><p>المجموع الفرعي: ${subtotal.toFixed(2)} ${escapeHtml(currency)}</p><p>الخصم: ${discountValue.toFixed(2)} ${escapeHtml(currency)}</p><p>الضريبة: ${taxValue.toFixed(2)} ${escapeHtml(currency)}</p><p class="total">الإجمالي: ${total.toFixed(2)} ${escapeHtml(currency)}</p></html>`;
  return { text: html, html, subtotal, tax: taxValue, total, currency };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'invoice-generator', hideFile: true, requiredFiles: false,
      fields: [
        { type: 'textarea', id: 'items', label: 'البنود: name|quantity|price في كل سطر', dir: 'ltr' },
        { type: 'input', id: 'currency', label: 'العملة', value: 'SAR' }, { type: 'input', id: 'tax', label: 'الضريبة %', inputType: 'number', value: 15 }, { type: 'input', id: 'discount', label: 'الخصم %', inputType: 'number', value: 0 },
      ],
      run: async (options) => {
        const result = run(options);
        return { ...result, blob: new Blob([result.html], { type: 'text/html;charset=utf-8' }), filename: 'shathaya-invoice.html' };
      },
    });
  },
};
