import { mountTextTool } from '../core/tool-ui.js';

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل قائمة أرقام مفصولة بمسافات أو فواصل.');
  const numbers = text.split(/[\s,;]+/).map((p) => Number(p)).filter((n) => Number.isFinite(n));
  if (!numbers.length) throw new Error('لا أرقام صالحة في المدخل.');
  const sorted = [...numbers].sort((a, b) => a - b);
  const mean = numbers.reduce((s, n) => s + n, 0) / numbers.length;
  const mid = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  const freq = new Map();
  for (const n of numbers) freq.set(n, (freq.get(n) || 0) + 1);
  const maxFreq = Math.max(...freq.values());
  const modes = maxFreq > 1 ? [...freq.entries()].filter(([, c]) => c === maxFreq).map(([n]) => n) : [];
  const range = sorted[sorted.length - 1] - sorted[0];
  const variance = numbers.reduce((s, n) => s + Math.pow(n - mean, 2), 0) / numbers.length;
  const stdDev = Math.sqrt(variance);
  return {
    text: `العدد: ${numbers.length}\nالمتوسط: ${mean.toFixed(2)}\nالوسيط: ${median}\nالمنوال: ${modes.length ? modes.join('، ') : 'لا منوال'}\nالمدى: ${range}\nالانحراف المعياري: ${stdDev.toFixed(2)}`,
    mean: Math.round(mean * 100) / 100, median, range, stdDev: Math.round(stdDev * 100) / 100, count: numbers.length,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'statistics', run, actionLabel: 'احسب', outputLabel: 'الإحصاءات' });
  },
};
