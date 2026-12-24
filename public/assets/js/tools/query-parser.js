import { mountTextTool } from '../core/tool-ui.js';

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل رابطاً أو Query String أولاً.');
  const input = text.trim();
  const queryStart = input.indexOf('?');
  const query = queryStart >= 0 ? input.slice(queryStart + 1) : input.replace(/^\?/, '');
  const params = {};
  const rows = [];
  for (const pair of query.split('&')) {
    if (!pair) continue;
    const eq = pair.indexOf('=');
    const rawKey = eq >= 0 ? pair.slice(0, eq) : pair;
    const rawValue = eq >= 0 ? pair.slice(eq + 1) : '';
    let key;
    let value;
    try {
      key = decodeURIComponent(rawKey.replace(/\+/g, ' '));
      value = decodeURIComponent(rawValue.replace(/\+/g, ' '));
    } catch {
      key = rawKey;
      value = rawValue;
    }
    params[key] = value;
    rows.push(`${key} = ${value}`);
  }
  const rebuilt = '?' + Object.entries(params).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join('&');
  return {
    text: (rows.length ? rows.join('\n') : 'لا وسائط') + '\n\nالرابط المعاد بناؤه: ' + rebuilt,
    params,
    rebuilt,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'query-parser', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'حلّل' });
  },
};
