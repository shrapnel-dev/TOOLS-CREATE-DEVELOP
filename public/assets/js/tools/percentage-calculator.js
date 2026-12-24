import { mountTextTool } from '../core/tool-ui.js';

export function run({ mode = 'whatPercent', a, b }) {
  const x = Number(a);
  const y = Number(b);
  if (!Number.isFinite(x) || !Number.isFinite(y)) throw new Error('أدخل قيمتين رقميتين.');
  if (mode === 'whatPercent') {
    if (y === 0) throw new Error('القيمة ب لا يمكن أن تكون صفراً.');
    const result = (x / y) * 100;
    return { text: `${x} تمثل ${result.toFixed(2)}% من ${y}`, result: Math.round(result * 100) / 100 };
  }
  if (mode === 'percentOf') {
    const result = (x / 100) * y;
    return { text: `${x}% من ${y} = ${result}`, result };
  }
  if (mode === 'change') {
    if (x === 0) throw new Error('القيمة القديمة لا يمكن أن تكون صفراً.');
    const result = ((y - x) / x) * 100;
    return { text: `التغير: ${result.toFixed(2)}%`, result: Math.round(result * 100) / 100 };
  }
  throw new Error('وضع غير معروف.');
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'percentage-calculator', run, actionLabel: 'احسب', swapFrom: false,
      textLabel: 'القيمة أ',
      fields: [
        {
          type: 'select', id: 'mode', label: 'الصيغة', value: 'whatPercent',
          options: [
            { value: 'whatPercent', label: 'أ تشكل كم % من ب' },
            { value: 'percentOf', label: 'أ% من ب تساوي كم' },
            { value: 'change', label: 'نسبة التغير من أ إلى ب' },
          ],
        },
        { type: 'input', id: 'b', label: 'القيمة ب' },
      ],
    });
  },
};
