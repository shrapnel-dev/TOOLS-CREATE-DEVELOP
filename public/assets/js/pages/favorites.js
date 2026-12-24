import { loadRegistry, toolUrl } from '../core/registry.js';
import { listFavorites, removeFavorite, exportFavorites, importFavorites } from '../core/favorites.js';
import { el, downloadText, toast } from '../core/ui.js';

function render() {
  const list = document.getElementById('favorites-list');
  const empty = document.getElementById('favorites-empty');
  if (!list) return;
  loadRegistry().then((registry) => {
    const bySlug = new Map(registry.tools.map((t) => [t.slug, t]));
    const items = listFavorites();
    list.textContent = '';
    for (const item of items) {
      const tool = bySlug.get(item.slug);
      if (!tool) continue;
      const remove = el('button', {
        type: 'button',
        class: 'btn btn-ghost btn-sm',
        text: 'إزالة',
        onclick: () => {
          removeFavorite(tool.slug);
          render();
        },
      });
      list.appendChild(el('div', { class: 'tool-card' },
        el('div', { class: 'tool-card-head' },
          el('h3', {}, el('a', { href: toolUrl(tool), text: tool.name_ar })),
          remove,
        ),
        el('p', { class: 'tool-card-desc', text: tool.desc_ar }),
      ));
    }
    empty.hidden = items.length > 0;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  render();
  const exportBtn = document.getElementById('fav-export');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      downloadText('shathaya-favorites.json', exportFavorites(), 'application/json;charset=utf-8');
    });
  }
  const importInput = document.getElementById('fav-import');
  if (importInput) {
    importInput.addEventListener('change', () => {
      const file = importInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          importFavorites(String(reader.result));
          toast('تم استيراد المفضلة ✓', 'success');
          render();
        } catch (e) {
          toast('ملف الاستيراد غير صالح', 'error');
        }
        importInput.value = '';
      };
      reader.readAsText(file);
    });
  }
});
