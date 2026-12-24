import { mountTextTool } from '../core/tool-ui.js';

export function run({ a, b }) {
  if (a === undefined || b === undefined || a === '' && b === '') throw new Error('أدخل النصين للمقارنة.');
  const linesA = a.split('\n');
  const linesB = b.split('\n');
  if (linesA.length > 2000 || linesB.length > 2000) throw new Error('النصان كبيران (حد 2000 سطر لكل نص).');
  const n = linesA.length;
  const m = linesB.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = linesA[i] === linesB[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const ops = [];
  let added = 0;
  let removed = 0;
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (linesA[i] === linesB[j]) { ops.push('  ' + linesA[i]); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { ops.push('- ' + linesA[i]); removed++; i++; }
    else { ops.push('+ ' + linesB[j]); added++; j++; }
  }
  while (i < n) { ops.push('- ' + linesA[i]); removed++; i++; }
  while (j < m) { ops.push('+ ' + linesB[j]); added++; j++; }
  return { text: ops.join('\n'), added, removed };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'text-diff', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'قارن',
      textLabel: 'النص الأول',
      fields: [{ type: 'textarea', id: 'b', label: 'النص الثاني', dir: 'ltr', rows: 6 }],
    });
  },
};
