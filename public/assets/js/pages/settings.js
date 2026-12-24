import { settings, store } from '../core/store.js';

function applyFontSize(size) {
  document.documentElement.setAttribute('data-fontsize', size);
}

function applyTheme(theme) {
  const resolved = theme === 'auto'
    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : theme;
  document.documentElement.setAttribute('data-theme', resolved);
}

document.addEventListener('DOMContentLoaded', () => {
  const current = settings.get();

  const themeGroup = document.getElementById('setting-theme');
  if (themeGroup) {
    themeGroup.querySelectorAll('input[name="theme"]').forEach((radio) => {
      radio.checked = radio.value === current.theme;
      radio.addEventListener('change', () => {
        if (!radio.checked) return;
        settings.patch({ theme: radio.value });
        applyTheme(radio.value);
      });
    });
  }

  const fontGroup = document.getElementById('setting-font');
  if (fontGroup) {
    fontGroup.querySelectorAll('input[name="fontSize"]').forEach((radio) => {
      radio.checked = radio.value === current.fontSize;
      radio.addEventListener('change', () => {
        if (!radio.checked) return;
        settings.patch({ fontSize: radio.value });
        applyFontSize(radio.value);
      });
    });
  }

  const rows = document.getElementById('setting-rows');
  if (rows) {
    rows.checked = current.showPersonalRows !== false;
    rows.addEventListener('change', () => {
      settings.patch({ showPersonalRows: rows.checked });
    });
  }

  const clearBtn = document.getElementById('clear-data');
  const confirmBox = document.getElementById('clear-confirm');
  if (clearBtn && confirmBox) {
    clearBtn.addEventListener('click', () => {
      confirmBox.hidden = false;
    });
    document.getElementById('clear-confirm-no').addEventListener('click', () => {
      confirmBox.hidden = true;
    });
    document.getElementById('clear-confirm-yes').addEventListener('click', () => {
      for (const key of ['sl:settings', 'sl:favorites', 'sl:history']) store.remove(key);
      window.location.href = '/';
    });
  }
});
