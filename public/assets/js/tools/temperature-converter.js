import { mountTextTool } from '../core/tool-ui.js';

export function run({ value, from = 'c', to = 'f' }) {
  const v = Number(value);
  if (!Number.isFinite(v)) throw new Error('أدخل قيمة رقمية.');
  let celsius;
  if (from === 'c') celsius = v;
  else if (from === 'f') celsius = (v - 32) * 5 / 9;
  else if (from === 'k') celsius = v - 273.15;
  else throw new Error('وحدة غير مدعومة.');
  if (celsius < -273.15) throw new Error('الحرارة أقل من الصفر المطلق.');
  let result;
  if (to === 'c') result = celsius;
  else if (to === 'f') result = celsius * 9 / 5 + 32;
  else if (to === 'k') result = celsius + 273.15;
  else throw new Error('وحدة غير مدعومة.');
  return { text: `${v}°${from.toUpperCase()} = ${Math.round(result * 100) / 100}°${to.toUpperCase()}`, result: Math.round(result * 100) / 100 };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'temperature-converter', run, actionLabel: 'حوّل', swapFrom: false,
      textLabel: 'القيمة',
      fields: [
        {
          type: 'select', id: 'from', label: 'من', value: 'c',
          options: [{ value: 'c', label: 'مئوي C' }, { value: 'f', label: 'فهرنهايت F' }, { value: 'k', label: 'كلفن K' }],
        },
        {
          type: 'select', id: 'to', label: 'إلى', value: 'f',
          options: [{ value: 'c', label: 'مئوي C' }, { value: 'f', label: 'فهرنهايت F' }, { value: 'k', label: 'كلفن K' }],
        },
      ],
    });
  },
};
