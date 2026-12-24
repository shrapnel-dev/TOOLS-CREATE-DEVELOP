import { mountTextTool } from '../core/tool-ui.js';

const CLAUSES = ['SELECT', 'FROM', 'WHERE', 'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT', 'OFFSET', 'INSERT INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE FROM', 'LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'OUTER JOIN', 'UNION ALL', 'UNION', 'JOIN'];

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل استعلام SQL أولاً.');
  let result = text.replace(/\s+/g, ' ').trim();
  for (const clause of CLAUSES) {
    const pattern = clause.replace(' ', '\\s+');
    const regex = clause === 'JOIN'
      ? new RegExp('(?<!LEFT )(?<!RIGHT )(?<!INNER )(?<!OUTER )\\bJOIN\\b', 'gi')
      : new RegExp('\\b' + pattern + '\\b', 'gi');
    result = result.replace(regex, (m) => '\n' + m.toUpperCase().replace(/\s+/g, ' '));
  }
  result = result.replace(/\b(and|or)\b/gi, (m) => '\n  ' + m.toUpperCase());
  return result.split('\n').map((l) => l.trimEnd()).filter((l) => l.trim()).join('\n');
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'sql-formatter', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'نسّق' });
  },
};
