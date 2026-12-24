import { mountTextTool } from '../core/tool-ui.js';

export function run({ heightCm, weightKg }) {
  const height = Number(heightCm);
  const weight = Number(weightKg);
  if (!Number.isFinite(height) || height <= 0 || height > 300) throw new Error('الطول بالسنتيمتر غير صالح.');
  if (!Number.isFinite(weight) || weight <= 0 || weight > 1000) throw new Error('الوزن بالكيلوجرام غير صالح.');
  const bmi = weight / Math.pow(height / 100, 2);
  const category = bmi < 18.5 ? 'نقص في الوزن' : bmi < 25 ? 'وزن طبيعي' : bmi < 30 ? 'زيادة في الوزن' : 'سمنة';
  return { text: `BMI: ${bmi.toFixed(1)}\nالتصنيف: ${category}`, bmi: Math.round(bmi * 10) / 10, category };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'bmi-calculator', run, actionLabel: 'احسب', swapFrom: false,
      textLabel: 'الطول بالسنتيمتر',
      fields: [{ type: 'input', id: 'weightKg', label: 'الوزن بالكيلوجرام' }],
    });
  },
};
