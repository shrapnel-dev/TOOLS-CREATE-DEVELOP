import { settings } from './store.js';

function currentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const button = document.getElementById('theme-toggle');
  if (button) {
    const next = theme === 'dark' ? 'light' : 'dark';
    button.setAttribute('aria-label', next === 'dark' ? 'التبديل إلى الوضع الليلي' : 'التبديل إلى الوضع الفاتح');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme());
  const button = document.getElementById('theme-toggle');
  if (!button) {
    return;
  }
  button.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    settings.patch({ theme: next });
    applyTheme(next);
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
    if (settings.get().theme === 'auto') {
      applyTheme(event.matches ? 'dark' : 'light');
    }
  });
});
