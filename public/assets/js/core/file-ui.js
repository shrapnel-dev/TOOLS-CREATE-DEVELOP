import { el, input, select, checkbox, textArea, outputPanel, copyButton, downloadBlob, formatMs, toast } from './ui.js';
import { restoreFormState } from './share.js';

function makeField(config) {
  if (config.type === 'textarea') return textArea(config);
  if (config.type === 'select') return select(config);
  if (config.type === 'checkbox') return checkbox(config);
  return input({ ...config, type: config.inputType || 'text' });
}

function readControl(control) {
  return control.type === 'checkbox' ? control.checked : control.value;
}

export function mountFileTool(root, ctx, config) {
  const controls = new Map();
  const fieldsWrap = el('div', { class: 'tool-fields' });
  const fileInput = el('input', {
    class: 'input', id: `${config.slug}-file`, type: 'file',
    accept: config.accept || '', multiple: Boolean(config.multiple),
  });
  const fileLabel = el('label', { htmlFor: fileInput.id, text: config.fileLabel || 'اختر الملف' });
  const fileHelp = el('p', { class: 'page-sub', text: config.fileHelp || 'الملفات تعالج داخل متصفحك فقط.' });
  if (!config.hideFile) fieldsWrap.append(el('div', { class: 'field' }, fileLabel, fileInput, fileHelp));
  for (const fieldConfig of config.fields || []) {
    const wrapper = makeField(fieldConfig);
    const control = wrapper.querySelector('textarea, input, select');
    if (control) controls.set(fieldConfig.id, control);
    fieldsWrap.appendChild(wrapper);
  }
  const errorBox = el('p', { class: 'field-error', role: 'alert', 'aria-live': 'assertive' });
  const timeBox = el('p', { class: 'page-sub', 'aria-live': 'polite' });
  const output = outputPanel({ id: `${config.slug}-output`, label: config.outputLabel || 'الناتج', dir: config.outputDir || 'auto' });
  const runButton = el('button', { type: 'button', class: 'btn btn-primary', text: config.actionLabel || 'تنفيذ' });
  const clearButton = el('button', { type: 'button', class: 'btn btn-ghost', text: 'مسح' });
  const downloadButton = el('button', { type: 'button', class: 'btn btn-secondary', text: 'تنزيل الملف' });
  const copy = copyButton(() => output.value, 'نسخ الناتج');
  const preview = el('div', { class: 'tool-preview', 'aria-live': 'polite' });
  let currentBlob = null;
  let currentName = config.filename || 'shathaya-output.bin';
  downloadButton.hidden = true;
  const actions = el('div', { class: 'tool-actions' }, runButton, downloadButton, copy, clearButton);

  const values = () => Object.fromEntries([...controls.entries()].map(([id, control]) => [id, readControl(control)]));
  const validateFiles = (files) => {
    if (config.requiredFiles !== false && files.length === 0) throw new Error(config.emptyMessage || 'اختر ملفاً أولاً.');
    if (!config.multiple && files.length > 1) throw new Error('يُسمح بملف واحد فقط.');
    for (const file of files) {
      if (config.maxSize && file.size > config.maxSize) throw new Error(`حجم الملف ${file.name} يتجاوز الحد المسموح.`);
      if (config.accept) {
        const accepted = config.accept.split(',').map((item) => item.trim().toLowerCase()).filter(Boolean);
        const name = file.name.toLowerCase();
        const type = file.type.toLowerCase();
        const okay = accepted.some((item) => item.startsWith('.') ? name.endsWith(item) : item.endsWith('/*') ? type.startsWith(item.slice(0, -1)) : type === item);
        if (!okay) throw new Error(`نوع الملف ${file.name} غير مدعوم.`);
      }
    }
  };

  runButton.addEventListener('click', async () => {
    errorBox.textContent = '';
    timeBox.textContent = '';
    preview.replaceChildren();
    currentBlob = null;
    downloadButton.hidden = true;
    runButton.disabled = true;
    const start = performance.now();
    try {
      const files = [...fileInput.files];
      if (!config.hideFile) validateFiles(files);
      const result = await config.run({ ...values(), files, file: files[0] });
      const value = typeof result === 'string' ? result : result.text || '';
      output.value = value;
      if (result && result.blob) {
        currentBlob = result.blob;
        currentName = result.filename || currentName;
        downloadButton.hidden = false;
        if (result.blob.type.startsWith('image/')) {
          const image = el('img', { src: URL.createObjectURL(result.blob), alt: 'معاينة الناتج', style: 'max-width:100%;max-height:360px;border-radius:8px' });
          image.addEventListener('load', () => URL.revokeObjectURL(image.src), { once: true });
          preview.appendChild(image);
        }
      }
      timeBox.textContent = formatMs(performance.now() - start);
      ctx.recordUsage();
    } catch (error) {
      output.value = '';
      errorBox.textContent = error && error.message ? error.message : 'حدث خطأ غير متوقع. أعد المحاولة.';
    } finally {
      runButton.disabled = false;
    }
  });
  downloadButton.addEventListener('click', () => {
    if (currentBlob) downloadBlob(currentName, currentBlob);
    else if (output.value) downloadBlob(currentName, new Blob([output.value], { type: config.mime || 'text/plain;charset=utf-8' }));
  });
  clearButton.addEventListener('click', () => {
    fileInput.value = '';
    for (const control of controls.values()) {
      if (control.type === 'checkbox') control.checked = false;
      else control.value = control.tagName === 'SELECT' ? control.options[0]?.value || '' : '';
    }
    output.value = '';
    errorBox.textContent = '';
    timeBox.textContent = '';
    preview.replaceChildren();
    currentBlob = null;
    downloadButton.hidden = true;
  });
  root.append(fieldsWrap, errorBox, actions, timeBox, preview, output.element);
  restoreFormState(root, controls).then((restored) => { if (restored) runButton.click(); });
}
