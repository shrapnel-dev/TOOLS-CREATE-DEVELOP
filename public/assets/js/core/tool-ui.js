import { el, input, select, checkbox, textArea, outputPanel, copyButton, downloadText, formatMs } from './ui.js';
import { restoreFormState } from './share.js';

function buildField(config) {
  switch (config.type) {
    case 'textarea':
      return textArea(config);
    case 'input':
      return input({ ...config, type: config.inputType || 'text' });
    case 'select':
      return select(config);
    case 'checkbox':
      return checkbox(config);
    default:
      throw new Error('unknown field type: ' + config.type);
  }
}

function readControl(control) {
  if (control.type === 'checkbox') return control.checked;
  return control.value;
}

/**
 * الواجهة الموحّدة للأدوات النصية: حقول → تنفيذ → مخرجات + نسخ/تنزيل/مسح/تبديل + زمن فعلي.
 * config.run(values) قد يكون sync أو async ويعيد نصاً أو {text, filename, mime}.
 */
export function buildTool(root, ctx, config) {
  const controls = new Map();
  const fieldsWrap = el('div', { class: 'tool-fields' });
  const errorBox = el('p', { class: 'field-error', role: 'alert', 'aria-live': 'assertive' });
  const timeBox = el('p', { class: 'page-sub', 'aria-live': 'polite' });

  for (const fc of config.fields) {
    const wrapper = buildField(fc);
    const control = wrapper.querySelector('textarea, input, select');
    if (control) {
      controls.set(fc.id, control);
      const sync = () => {
        errorBox.textContent = '';
      };
      control.addEventListener('input', sync);
      control.addEventListener('change', sync);
    }
    fieldsWrap.appendChild(wrapper);
  }

  const values = () => Object.fromEntries([...controls.entries()].map(([id, control]) => [id, readControl(control)]));

  const output = outputPanel({ id: `${config.slug}-output`, label: config.outputLabel || 'الناتج', dir: config.outputDir || 'auto' });
  const runButton = el('button', { type: 'button', class: 'btn btn-primary', text: config.primaryActionLabel || 'تنفيذ' });
  const clearButton = el('button', { type: 'button', class: 'btn btn-ghost', text: 'مسح' });
  const actions = el('div', { class: 'tool-actions' }, runButton, copyButton(() => output.value, 'نسخ الناتج'), clearButton);

  if (config.filename) {
    actions.appendChild(el('button', {
      type: 'button',
      class: 'btn btn-secondary',
      text: 'تنزيل',
      onclick: () => {
        if (output.value) downloadText(config.filename, output.value, config.mime || 'text/plain;charset=utf-8');
      },
    }));
  }

  if (config.swapFrom && controls.has(config.swapFrom)) {
    actions.appendChild(el('button', {
      type: 'button',
      class: 'btn btn-ghost',
      text: '⇄ تبديل الإدخال بالمخرج',
      onclick: () => {
        if (!output.value) return;
        controls.get(config.swapFrom).value = output.value;
      },
    }));
  }

  clearButton.addEventListener('click', () => {
    for (const control of controls.values()) {
      if (control.type === 'checkbox') control.checked = false;
      else if (control.tagName === 'SELECT') control.selectedIndex = 0;
      else control.value = '';
    }
    output.value = '';
    errorBox.textContent = '';
    timeBox.textContent = '';
  });

  runButton.addEventListener('click', async () => {
    errorBox.textContent = '';
    timeBox.textContent = '';
    runButton.disabled = true;
    const start = performance.now();
    try {
      const result = await config.run(values());
      output.value = typeof result === 'string' ? result : (result.text ?? '');
      timeBox.textContent = formatMs(performance.now() - start);
      ctx.recordUsage();
    } catch (err) {
      output.value = '';
      errorBox.textContent = err && err.message ? err.message : 'حدث خطأ غير متوقع. أعد المحاولة.';
    } finally {
      runButton.disabled = false;
    }
  });

  root.append(fieldsWrap, errorBox, actions, timeBox, output.element);
  restoreFormState(root, controls).then((restored) => { if (restored) runButton.click(); });
}

/**
 * تركيب سريع لأداة نصية قياسية: حقل «text» + حقول إضافية أسماؤها تطابق params دالة run.
 */
export function mountTextTool(root, ctx, config) {
  buildTool(root, ctx, {
    slug: config.slug,
    primaryActionLabel: config.actionLabel || 'تنفيذ',
    outputLabel: config.outputLabel || 'الناتج',
    outputDir: config.outputDir || 'auto',
    swapFrom: config.swapFrom === false ? null : 'text',
    filename: config.filename,
    mime: config.mime,
    fields: [
      { type: 'textarea', id: 'text', label: config.textLabel || 'النص المدخل', dir: config.inputDir || 'auto', rows: config.rows || 6 },
      ...(config.fields || []),
    ],
    run: config.run,
  });
}
