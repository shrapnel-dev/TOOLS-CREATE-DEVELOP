let cachePromise = null;

export function loadRegistry() {
  if (!cachePromise) {
    cachePromise = fetch('/registry.json')
      .then((res) => {
        if (!res.ok) throw new Error('registry fetch failed');
        return res.json();
      })
      .catch((err) => {
        cachePromise = null;
        throw err;
      });
  }
  return cachePromise;
}

export function normalizeAr(text) {
  return String(text)
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

export function searchTools(tools, query) {
  const q = normalizeAr(query);
  if (!q) return [];
  const scored = [];
  for (const tool of tools) {
    const name = normalizeAr(tool.name_ar + ' ' + tool.name_en);
    let score = 0;
    if (name === q) score = 10;
    else if (name.startsWith(q) || name.includes(q)) score = 6;
    if (score === 0) {
      for (const kw of [...(tool.keywords_ar || []), ...(tool.keywords_en || [])]) {
        if (normalizeAr(kw).includes(q)) {
          score = 4;
          break;
        }
      }
    }
    if (score === 0 && normalizeAr(tool.desc_ar).includes(q)) score = 2;
    if (score > 0) scored.push({ tool, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.tool);
}

export function toolUrl(tool) {
  return tool.status === 'done' ? '/tools/' + tool.slug : '/search?q=' + encodeURIComponent(tool.name_ar);
}

export function labName(labs, id) {
  const lab = labs.find((l) => l.id === id);
  return lab ? lab.name_ar : id;
}
