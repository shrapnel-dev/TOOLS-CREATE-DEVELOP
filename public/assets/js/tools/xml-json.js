import { mountTextTool } from '../core/tool-ui.js';

function parseXml(text) {
  const tokens = text.match(/<[^>]*>|[^<]+/g) || [];
  const stack = [];
  let root = null;
  for (const token of tokens) {
    if (token.startsWith('</')) {
      const node = stack.pop();
      if (!node) throw new Error('بنية XML غير متوازنة.');
      if (stack.length) stack[stack.length - 1].children.push(node);
      else root = node;
    } else if (token.startsWith('<')) {
      if (/^<\?|^<!|^<!--/.test(token)) continue;
      const name = /^<\s*([\w:.-]+)/.exec(token)?.[1];
      if (!name) throw new Error('وسم XML غير صالح: ' + token);
      const attributes = {};
      for (const m of token.matchAll(/([\w:.-]+)\s*=\s*"([^"]*)"/g)) attributes[m[1]] = m[2];
      const node = { tag: name, attributes, children: [], text: '' };
      if (/\/\s*>$/.test(token)) {
        if (stack.length) stack[stack.length - 1].children.push(node);
        else root = node;
      } else stack.push(node);
    } else if (stack.length && token.trim()) {
      stack[stack.length - 1].text += token.trim();
    }
  }
  if (stack.length) throw new Error('بنية XML غير مكتملة: وسوم غير مغلقة.');
  if (!root) throw new Error('لم يوجد عنصر جذر في XML.');
  return root;
}

function toXml(node) {
  if (Array.isArray(node)) return node.map(toXml).join('');
  const attrs = Object.entries(node.attributes || {}).map(([k, v]) => ` ${k}="${v}"`).join('');
  const children = (node.children || []).map(toXml).join('');
  const text = node.text ? String(node.text) : '';
  if (!children && !text) return `<${node.tag}${attrs}/>`;
  return `<${node.tag}${attrs}>${text}${children}</${node.tag}>`;
}

export function run({ text, direction = 'xml-to-json' }) {
  if (!text || !text.trim()) throw new Error('أدخل المحتوى أولاً.');
  try {
    if (direction === 'xml-to-json') return JSON.stringify(parseXml(text), null, 2);
    const data = JSON.parse(text);
    return toXml(data);
  } catch (e) {
    if (e instanceof SyntaxError) throw new Error('JSON غير صالح. تحقق ثم أعد المحاولة.');
    throw e;
  }
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'xml-json', run, inputDir: 'ltr', outputDir: 'ltr',
      fields: [{
        type: 'select', id: 'direction', label: 'الاتجاه', value: 'xml-to-json',
        options: [{ value: 'xml-to-json', label: 'XML → JSON' }, { value: 'json-to-xml', label: 'JSON → XML' }],
      }],
    });
  },
};
