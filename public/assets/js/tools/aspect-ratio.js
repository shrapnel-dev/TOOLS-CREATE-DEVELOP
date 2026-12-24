import { mountTextTool } from '../core/tool-ui.js';

function gcd(a, b) {
  while (b) { [a, b] = [b, a % b]; }
  return a;
}

export function run({ mode = 'from-ratio', width, height, ratioW = 16, ratioH = 9 }) {
  const w = Number(width);
  if (!Number.isFinite(w) || w <= 0) throw new Error('العرض يجب أن يكون رقماً موجباً.');
  if (mode === 'from-ratio') {
    const rw = Number(ratioW);
    const rh = Number(ratioH);
    if (![rw, rh].every((n) => Number.isFinite(n) && n > 0)) throw new Error('نسبة غير صالحة.');
    const divisor = gcd(rw, rh);
    const simplified = `${rw / divisor}:${rh / divisor}`;
    const computedHeight = Math.round((w * rh) / rw);
    const common = ['16:9', '4:3', '1:1', '21:9'].map((r) => {
      const [a, b] = r.split(':').map(Number);
      return `${r} → ${w}x${Math.round((w * b) / a)}`;
    });
    return {
      text: `النسبة المبسطة: ${simplified}\nالارتفاع المطلوب لعرض ${w}: ${computedHeight}px\n\nمقاسات شائعة بعرض ${w}:\n${common.join('\n')}`,
      height: computedHeight,
      ratio: simplified,
    };
  }
  const h = Number(height);
  if (!Number.isFinite(h) || h <= 0) throw new Error('الارتفاع يجب أن يكون رقماً موجباً.');
  const divisor = gcd(w, h);
  const ratio = `${w / divisor}:${h / divisor}`;
  return { text: `النسبة: ${ratio}\nالأبعاد: ${w}x${h}`, ratio };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'aspect-ratio', run, actionLabel: 'احسب', swapFrom: false,
      textLabel: 'العرض (px)',
      fields: [
        {
          type: 'select', id: 'mode', label: 'الوضع', value: 'from-ratio',
          options: [{ value: 'from-ratio', label: 'من نسبة إلى ارتفاع' }, { value: 'from-dimensions', label: 'من أبعاد إلى نسبة' }],
        },
        { type: 'input', id: 'height', label: 'الارتفاع (لـ from-dimensions)' },
        { type: 'input', id: 'ratioW', label: 'بسط النسبة', inputType: 'number', value: 16 },
        { type: 'input', id: 'ratioH', label: 'مقام النسبة', inputType: 'number', value: 9 },
      ],
    });
  },
};
