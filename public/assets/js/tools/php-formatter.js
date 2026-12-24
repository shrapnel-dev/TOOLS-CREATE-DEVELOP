import { mountTextTool } from '../core/tool-ui.js';

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل كود PHP أولاً.');
  let depth = 0;
  const lines = [];
  const statements = text.replace(/\s+/g, ' ').split(/(?<=[{};])/).map((s) => s.trim()).filter(Boolean);
  for (let statement of statements) {
    statement = statement.replace(/([)\w])\{/g, '$1 {');
    if (statement.startsWith('}')) depth = Math.max(0, depth - 1);
    lines.push('  '.repeat(depth) + statement);
    const opens = (statement.match(/{/g) || []).length;
    const closes = (statement.match(/}/g) || []).length;
    depth += opens - closes;
    if (depth < 0) depth = 0;
  }
  return lines.join('\n');
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'php-formatter', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'نسّق' });
  },
};
