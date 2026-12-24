import { mountTextTool } from '../core/tool-ui.js';

export function run({ text }) {
  const n = Number(text);
  if (!Number.isInteger(n) || n < 2 || n > Number.MAX_SAFE_INTEGER) throw new Error('أدخل عدداً صحيحاً بين 2 و 9007199254740991.');
  const factors = [];
  let remaining = n;
  for (let f = 2; f * f <= remaining; f++) {
    while (remaining % f === 0) {
      factors.push(f);
      remaining /= f;
    }
  }
  if (remaining > 1) factors.push(remaining);
  const isPrime = factors.length === 1 && factors[0] === n;
  const grouped = [...new Set(factors)].map((f) => `${f}^${factors.filter((x) => x === f).length}`).join(' × ');
  return {
    text: `${n} ${isPrime ? 'عدد أولي ✓' : 'عدد مركب'}\nالعوامل الأولية: ${factors.join(' × ')}\nالتحليل: ${grouped}`,
    isPrime, factors,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'prime-factors', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'حلّل', swapFrom: false, textLabel: 'العدد' });
  },
};
