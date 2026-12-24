import { store } from './store.js';

const KEY = 'sl:history';
const MAX = 100;

export function listHistory() {
  const data = store.read(KEY, {});
  return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
}

export function recordUsage(slug) {
  const history = listHistory();
  const entry = history[slug] || { count: 0, last: 0 };
  entry.count += 1;
  entry.last = Date.now();
  history[slug] = entry;
  const slugs = Object.keys(history).sort((a, b) => history[b].last - history[a].last);
  const trimmed = {};
  for (const key of slugs.slice(0, MAX)) trimmed[key] = history[key];
  store.write(KEY, trimmed);
}

export function clearHistory() {
  store.remove(KEY);
}

export function mostUsed(limit = 4) {
  const history = listHistory();
  return Object.entries(history)
    .sort((a, b) => b[1].count - a[1].count || b[1].last - a[1].last)
    .slice(0, limit)
    .map(([slug]) => slug);
}
