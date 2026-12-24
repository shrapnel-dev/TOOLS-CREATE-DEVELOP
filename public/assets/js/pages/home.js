import { loadRegistry, toolUrl } from '../core/registry.js';
import { listFavorites } from '../core/favorites.js';
import { mostUsed } from '../core/history.js';
import { settings } from '../core/store.js';
import { el } from '../core/ui.js';

function card(tool) {
  const link = el('a', { class: 'tool-card', href: toolUrl(tool) },
    el('div', { class: 'tool-card-head' }, el('h3', { text: tool.name_ar })),
    el('p', { class: 'tool-card-desc', text: tool.desc_ar }),
  );
  return link;
}

document.addEventListener('DOMContentLoaded', async () => {
  if (!settings.get().showPersonalRows) return;
  try {
    const registry = await loadRegistry();
    const bySlug = new Map(registry.tools.map((t) => [t.slug, t]));

    const recentSlugs = mostUsed(4);
    if (recentSlugs.length > 0) {
      const row = document.getElementById('recent-row');
      const list = document.getElementById('recent-list');
      for (const slug of recentSlugs) {
        const tool = bySlug.get(slug);
        if (tool) list.appendChild(card(tool));
      }
      row.hidden = false;
    }

    const favSlugs = listFavorites().map((f) => f.slug);
    if (favSlugs.length > 0) {
      const row = document.getElementById('favorites-row');
      const list = document.getElementById('fav-row-list');
      for (const slug of favSlugs) {
        const tool = bySlug.get(slug);
        if (tool) list.appendChild(card(tool));
      }
      row.hidden = false;
    }
  } catch (e) {
    // الصفوف الشخصية اختيارية؛ يبقى المحتوى الأساسي يعمل
  }
});
