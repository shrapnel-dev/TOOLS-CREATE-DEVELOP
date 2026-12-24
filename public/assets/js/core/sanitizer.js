const ALLOWED_TAGS = new Set(['p', 'br', 'strong', 'em', 'code', 'pre', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'a', 'blockquote', 'hr']);

function readHref(attrs) {
  const match = /(?:^|\s)href\s*=\s*"([^"]*)"/.exec(attrs || '') || /(?:^|\s)href\s*=\s*'([^']*)'/.exec(attrs || '');
  return match ? match[1] : '';
}

export function sanitizeHtml(html) {
  return String(html).replace(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g, (match, closing, rawTag, attrs) => {
    const tag = rawTag.toLowerCase();
    if (!ALLOWED_TAGS.has(tag)) return '';
    if (closing) return `</${tag}>`;
    if (tag === 'br' || tag === 'hr') return `<${tag}>`;
    if (tag === 'a') {
      const href = readHref(attrs);
      if (/^(https?:|mailto:|\/|#)/i.test(href)) {
        return `<a href="${href.replace(/"/g, '&quot;')}" rel="noopener noreferrer">`;
      }
      return '<a>';
    }
    return `<${tag}>`;
  });
}
