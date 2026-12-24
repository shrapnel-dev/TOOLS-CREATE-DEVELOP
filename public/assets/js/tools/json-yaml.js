import { mountTextTool } from '../core/tool-ui.js';

const RESERVED = new Set(['true', 'false', 'null', 'yes', 'no', 'on', 'off', '~']);

function scalarToYaml(value) {
  if (value === null || value === undefined) return 'null';
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (typeof value === 'number') return String(value);
  const s = String(value);
  if (s !== '' && !RESERVED.has(s.toLowerCase()) && !/^[\w.-]+$/.test(s) === false && !/^\d/.test(s)) return s;
  if (s !== '' && /^[\w .-]+$/.test(s) && !RESERVED.has(s.toLowerCase()) && !/^\d+$/.test(s) && !s.includes(': ') && !s.includes(' #')) return s;
  return JSON.stringify(s);
}

function isScalar(value) {
  return value === null || typeof value !== 'object';
}

function toYamlBlock(value, indent) {
  const pad = ' '.repeat(indent);
  if (Array.isArray(value)) {
    return value.map((item) => {
      if (isScalar(item)) return pad + '- ' + scalarToYaml(item);
      return pad + '-\n' + toYamlBlock(item, indent + 2);
    }).join('\n');
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).map(([key, val]) => {
      if (isScalar(val)) return `${pad}${key}: ${scalarToYaml(val)}`;
      return `${pad}${key}:\n${toYamlBlock(val, indent + 2)}`;
    }).join('\n');
  }
  return pad + scalarToYaml(value);
}

function parseScalar(raw) {
  const s = raw.trim();
  if (s === 'null' || s === '~') return null;
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (s.startsWith('"')) {
    try { return JSON.parse(s); } catch { throw new Error('قيمة YAML بين علامات التنصيص غير صالحة.'); }
  }
  if (s.startsWith("'")) return s.slice(1, -1).replace(/''/g, "'");
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  return s;
}

function parseBlock(lines, start, indent) {
  let index = start;
  const isArray = lines[index] && lines[index].indent === indent && lines[index].content.startsWith('-');
  const result = isArray ? [] : {};
  while (index < lines.length) {
    const line = lines[index];
    if (line.indent < indent) break;
    if (line.indent > indent) throw new Error('تنسيق YAML غير صالح ( بادئة غير متوقعة في السطر ' + (index + 1) + ').');
    if (isArray) {
      if (!line.content.startsWith('-')) break;
      const rest = line.content.slice(1).trim();
      if (rest) {
        result.push(parseScalar(rest));
        index++;
      } else {
        const nested = parseBlock(lines, index + 1, indent + 2);
        result.push(nested.value);
        index = nested.index;
      }
    } else {
      const match = /^([^:]+):\s*(.*)$/.exec(line.content);
      if (!match) throw new Error('سطر YAML غير صالح: ' + line.content);
      const key = match[1].trim();
      if (match[2]) {
        result[key] = parseScalar(match[2]);
        index++;
      } else {
        const nested = parseBlock(lines, index + 1, indent + 2);
        result[key] = nested.value;
        index = nested.index;
      }
    }
  }
  return { value: result, index };
}

export function run({ text, direction = 'json-to-yaml' }) {
  if (!text || !text.trim()) throw new Error('أدخل المحتوى أولاً.');
  if (direction === 'json-to-yaml') {
    let data;
    try { data = JSON.parse(text); } catch { throw new Error('JSON غير صالح. تحقق ثم أعد المحاولة.'); }
    return toYamlBlock(data, 0);
  }
  if (/:\s*[&*|>]/.test(text) || /^\s*[\[&*!]/.test(text) || /!!\w/.test(text)) {
    throw new Error('ميزات YAML المتقدمة (مراسي، روابط، كتل نصية) غير مدعومة بهذه الأداة.');
  }
  const lines = text.split(/\r?\n/)
    .filter((l) => l.trim() && !l.trim().startsWith('#'))
    .map((l) => ({ indent: l.length - l.trimStart().length, content: l.trim() }));
  if (!lines.length) throw new Error('لا محتوى YAML صالح.');
  try {
    const parsed = parseBlock(lines, 0, lines[0].indent);
    return JSON.stringify(parsed.value, null, 2);
  } catch (e) {
    throw new Error(e.message || 'تعذر تحليل YAML.');
  }
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'json-yaml', run, inputDir: 'ltr', outputDir: 'ltr',
      fields: [{
        type: 'select', id: 'direction', label: 'الاتجاه', value: 'json-to-yaml',
        options: [{ value: 'json-to-yaml', label: 'JSON → YAML' }, { value: 'yaml-to-json', label: 'YAML → JSON' }],
      }],
    });
  },
};
