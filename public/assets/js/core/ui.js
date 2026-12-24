export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs || {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key === 'htmlFor') node.htmlFor = value;
    else if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2), value);
    else if (key === 'dataset') Object.assign(node.dataset, value);
    else node.setAttribute(key, value === true ? '' : value);
  }
  for (const child of children.flat()) {
    if (child === null || child === undefined) continue;
    node.append(child.nodeType ? child : document.createTextNode(String(child)));
  }
  return node;
}

let toastRegion = null;

export function toast(message, type = 'info') {
  if (!toastRegion) {
    toastRegion = el('div', { class: 'toast-region', 'aria-live': 'polite' });
    document.body.appendChild(toastRegion);
  }
  const item = el('div', { class: `toast toast-${type}`, text: message });
  toastRegion.appendChild(item);
  setTimeout(() => item.remove(), 2500);
}

export async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      // fallback below
    }
  }
  const area = el('textarea', { class: 'clipboard-fallback', readonly: true, text });
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (e) {
    ok = false;
  }
  area.remove();
  return ok;
}

export function copyButton(getText, label = 'نسخ') {
  const button = el('button', { type: 'button', class: 'btn btn-secondary btn-sm' }, label);
  button.addEventListener('click', async () => {
    const text = getText();
    if (!text) {
      toast('لا يوجد ناتج للنسخ', 'error');
      return;
    }
    const ok = await copyText(text);
    if (ok) {
      const original = button.textContent;
      button.textContent = 'تم النسخ ✓';
      setTimeout(() => {
        button.textContent = original;
      }, 2000);
    } else {
      toast('تعذر النسخ تلقائياً؛ حدّد النص وانسخه يدوياً', 'error');
    }
  });
  return button;
}

export function downloadBlob(filename, blob) {
  const url = URL.createObjectURL(blob);
  const link = el('a', { href: url, download: filename });
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadText(filename, text, mime = 'text/plain;charset=utf-8') {
  downloadBlob(filename, new Blob([text], { type: mime }));
}

export function field(labelText, control, errorId) {
  const id = control.id;
  return el('div', { class: 'field' },
    el('label', { htmlFor: id, text: labelText }),
    control,
    errorId ? el('p', { class: 'field-error', id: errorId, role: 'alert' }) : null,
  );
}

export function textArea({ id, label, dir = 'auto', rows = 6, maxLength = 5000000, placeholder = '' }) {
  const area = el('textarea', {
    class: 'textarea', id, rows, dir, maxlength: maxLength, placeholder,
  });
  return field(label, area);
}

export function input({ id, label, type = 'text', value = '', min, max, step, dir = 'auto' }) {
  const attrs = { class: 'input', id, type, value, dir };
  if (min !== undefined) attrs.min = min;
  if (max !== undefined) attrs.max = max;
  if (step !== undefined) attrs.step = step;
  return field(label, el('input', attrs));
}

export function select({ id, label, options, value }) {
  const selectEl = el('select', { class: 'select', id });
  for (const opt of options) {
    const option = el('option', { value: opt.value, text: opt.label });
    if (String(opt.value) === String(value)) option.selected = true;
    selectEl.appendChild(option);
  }
  return field(label, selectEl);
}

export function checkbox({ id, label, checked = false, onChange }) {
  const box = el('input', { type: 'checkbox', id, onchange: onChange });
  box.checked = checked;
  return el('label', { class: 'checkbox-label', htmlFor: id }, box, ' ', label);
}

export function outputPanel({ id, label = 'الناتج', dir = 'auto' } = {}) {
  const area = el('textarea', { class: 'textarea output-area', id, dir, readonly: true, rows: 6 });
  const wrap = el('div', { class: 'field' },
    el('label', { htmlFor: id, text: label }),
    area,
  );
  return {
    element: wrap,
    get value() {
      return area.value;
    },
    set value(text) {
      area.value = text;
    },
    area,
  };
}

export function formatMs(ms) {
  return `تم خلال ${Math.round(ms)}ms`;
}
