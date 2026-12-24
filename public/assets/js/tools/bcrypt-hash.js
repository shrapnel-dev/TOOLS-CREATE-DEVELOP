import { el, field, input, select, outputPanel } from '../core/ui.js';

export default {
  mount(root, ctx) {
    const token = document.body.dataset.csrfToken || '';
    const passwordField = field('كلمة المرور', el('input', { class: 'input', id: 'bcrypt-password', type: 'password', maxlength: 200, dir: 'ltr' }));
    const modeField = select({
      id: 'bcrypt-mode', label: 'العملية', value: 'hash',
      options: [{ value: 'hash', label: 'إنشاء هاش' }, { value: 'verify', label: 'التحقق من كلمة مرور ضد هاش' }],
    });
    const roundsField = input({ id: 'bcrypt-rounds', label: 'عدد الجولات (10-14)', inputType: 'number', value: 12, min: 10, max: 14 });
    roundsField.querySelector('input').type = 'number';
    const hashField = field('الهاش للتحقق منه', el('textarea', { class: 'textarea', id: 'bcrypt-hash-input', dir: 'ltr', rows: 3 }));
    const output = outputPanel({ id: 'bcrypt-output', label: 'النتيجة', dir: 'ltr' });
    const errorBox = el('p', { class: 'field-error', role: 'alert' });
    const runButton = el('button', { type: 'button', class: 'btn btn-primary', text: 'تنفيذ على الخادم (حذف فوري)' });

    modeField.querySelector('select').addEventListener('change', (event) => {
      hashField.style.display = event.target.value === 'verify' ? '' : 'none';
      roundsField.style.display = event.target.value === 'hash' ? '' : 'none';
    });
    hashField.style.display = 'none';

    runButton.addEventListener('click', async () => {
      errorBox.textContent = '';
      runButton.disabled = true;
      const mode = modeField.querySelector('select').value;
      const body = new URLSearchParams({
        mode,
        password: passwordField.querySelector('input').value,
        rounds: roundsField.querySelector('input').value,
        hash: hashField.querySelector('textarea').value,
      });
      try {
        const response = await fetch('/api/bcrypt', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-CSRF-Token': token },
          body,
        });
        const data = await response.json();
        if (!response.ok) {
          errorBox.textContent = data.error || 'حدث خطأ غير متوقع.';
          output.value = '';
        } else if (mode === 'hash') {
          output.value = data.hash;
          ctx.recordUsage();
        } else {
          output.value = data.valid ? 'كلمة المرور صحيحة ✓' : 'كلمة المرور غير مطابقة ✗';
          ctx.recordUsage();
        }
      } catch (e) {
        errorBox.textContent = 'تعذر الاتصال بالخادم. تحقق من الاتصال ثم أعد المحاولة.';
      } finally {
        runButton.disabled = false;
      }
    });

    root.append(passwordField, modeField, roundsField, hashField, errorBox,
      el('div', { class: 'tool-actions' }, runButton), output.element);
  },
};
