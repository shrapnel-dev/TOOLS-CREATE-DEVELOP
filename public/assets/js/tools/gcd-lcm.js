import { mountTextTool } from '../core/tool-ui.js';

function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { [a, b] = [b, a % b]; }
  return a;
}

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل أعداداً مفصولة بمسافات أو فواصل.');
  const numbers = text.split(/[\s,;]+/).map(Number);
  if (numbers.some((n) => !Number.isInteger(n) || n <= 0)) throw new Error('كل القيم يجب أن تكون أعداداً صحيحة موجبة.');
  const g = numbers.reduce((acc, n) => gcd(acc, n));
  let l = 1;
  for (const n of numbers) {
    l = (l * n) / gcd(l, n);
    if (l > 1e15) throw new Error('المضاعف المشترك الأكبر تجاوز الحد الآمن (1e15).');
  }
  return { text: `ق.م.أ: ${g}\nق.م.م: ${l}`, gcd: g, lcm: l };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'gcd-lcm', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'احسب', swapFrom: false, textLabel: 'الأعداد' });
  },
};
