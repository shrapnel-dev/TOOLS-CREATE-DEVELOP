import { store } from './store.js';

const KEY = 'sl:favorites';

export function listFavorites() {
  const items = store.read(KEY, []);
  return Array.isArray(items) ? items : [];
}

export function isFavorite(slug) {
  return listFavorites().some((item) => item.slug === slug);
}

export function toggleFavorite(slug) {
  const items = listFavorites();
  const index = items.findIndex((item) => item.slug === slug);
  if (index >= 0) {
    items.splice(index, 1);
  } else {
    items.unshift({ slug, at: Date.now() });
  }
  store.write(KEY, items);
  return index < 0;
}

export function removeFavorite(slug) {
  store.write(KEY, listFavorites().filter((item) => item.slug !== slug));
}

export function exportFavorites() {
  return JSON.stringify({ platform: 'SHATHAYA LABS', version: 1, favorites: listFavorites() }, null, 2);
}

export function importFavorites(json) {
  const data = JSON.parse(json);
  const slugs = Array.isArray(data) ? data : data.favorites;
  if (!Array.isArray(slugs)) throw new Error('invalid favorites file');
  const existing = new Set(listFavorites().map((item) => item.slug));
  const items = listFavorites();
  for (const entry of slugs) {
    const slug = typeof entry === 'string' ? entry : entry && entry.slug;
    if (typeof slug === 'string' && !existing.has(slug)) {
      items.push({ slug, at: Date.now() });
      existing.add(slug);
    }
  }
  store.write(KEY, items);
  return items.length;
}

export function initFavoriteButton(button) {
  const slug = button.dataset.slug;
  function refresh() {
    const active = isFavorite(slug);
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-label', active ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة');
    const use = button.querySelector('use');
    if (use) use.setAttribute('href', active ? '/assets/icons/sprite.svg#icon-star-filled' : '/assets/icons/sprite.svg#icon-star');
  }
  refresh();
  button.addEventListener('click', () => {
    toggleFavorite(slug);
    refresh();
  });
}
