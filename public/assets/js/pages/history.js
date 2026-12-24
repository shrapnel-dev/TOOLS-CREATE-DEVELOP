import { loadRegistry, toolUrl } from '../core/registry.js';
import { listHistory, clearHistory } from '../core/history.js';
import { el } from '../core/ui.js';

function render() {
  const list = document.getElementById('history-list');
  const empty = document.getElementById('history-empty');
  if (!list) return;
  loadRegistry().then((registry) => {
    const bySlug = new Map(registry.tools.map((t) => [t.slug, t]));
    const history = listHistory();
    const entries = Object.entries(history).sort((a, b) => b[1].last - a[1].last);
    list.textContent = '';
    for (const [slug, entry] of entries) {
      const tool = bySlug.get(slug);
      if (!tool) continue;
      const date = new Date(entry.last).toLocaleString('ar', { dateStyle: 'medium', timeStyle: 'short' });
      list.appendChild(el('div', { class: 'tool-card' },
        el('div', { class: 'tool-card-head' },
          el('h3', {}, el('a', { href: toolUrl(tool), text: tool.name_ar })),
          el('span', { class: 'badge', text: `${entry.count} استخدام` }),
        ),
        el('p', { class: 'tool-card-desc', text: `آخر استخدام: ${date}` }),
      ));
    }
    empty.hidden = entries.length > 0;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  render();
  const clearBtn = document.getElementById('history-clear');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (window.confirm('مسح سجل الاستخدام نهائياً من هذا المتصفح؟')) {
        clearHistory();
        render();
      }
    });
  }
});
