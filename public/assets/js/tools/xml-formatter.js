import { mountTextTool } from '../core/tool-ui.js';

export function formatXml(text, indentSize = 2) {
  const tokens = text.match(/<[^>]*>|[^<]+/g) || [];
  const stack = [];
  const lines = [];
  let depth = 0;
  const pad = () => ' '.repeat(depth * indentSize);

  for (const token of tokens) {
    if (token.startsWith('</')) {
      const name = /^<\s*\/?\s*([\w:.-]+)/.exec(token)?.[1];
      const open = stack.pop();
      if (!open || open !== name) {
        throw new Error(`البنية غير متوازنة: وسم الإغلاق </${name}> لا يطابق ${open ? '<' + open + '>' : 'أي وسم مفتوح'}.`);
      }
      depth--;
      lines.push(pad() + token);
    } else if (token.startsWith('<')) {
      if (/^<\?|^<!|^<!--/.test(token)) {
        lines.push(pad() + token);
        continue;
      }
      const name = /^<\s*\/?\s*([\w:.-]+)/.exec(token)?.[1];
      const selfClosing = /\/\s*>$/.test(token);
      lines.push(pad() + token);
      if (!selfClosing && name) {
        stack.push(name);
        depth++;
      }
    } else if (token.trim()) {
      lines.push(pad() + token.trim());
    }
  }
  if (stack.length) {
    throw new Error('البنية غير مكتملة: وسوم غير مغلقة: ' + stack.join(', ') + '.');
  }
  return lines.join('\n');
}

export function run({ text, indent = 2 }) {
  if (!text || !text.trim()) throw new Error('أدخل كود XML أولاً.');
  return formatXml(text, Number(indent) === 4 ? 4 : 2);
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'xml-formatter', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'نسّق',
      fields: [{
        type: 'select', id: 'indent', label: 'المسافة البادئة', value: 2,
        options: [{ value: 2, label: 'مسافتان' }, { value: 4, label: '4 مسافات' }],
      }],
    });
  },
};
