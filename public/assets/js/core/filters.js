document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form.filters select').forEach((select) => {
    select.addEventListener('change', () => select.form.submit());
  });
});
