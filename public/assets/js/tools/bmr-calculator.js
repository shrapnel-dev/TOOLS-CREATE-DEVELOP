import { mountTextTool } from '../core/tool-ui.js';

const ACTIVITY = { sedentary: 1.2, light: 1.375, moderate: 1.55, high: 1.725, athlete: 1.9 };

export function run({ gender, age, heightCm, weightKg, activity = 'moderate' }) {
  const a = Number(age);
  const h = Number(heightCm);
  const w = Number(weightKg);
  if (![a, h, w].every((n) => Number.isFinite(n) && n > 0)) throw new Error('العمر والطول والوزن يجب أن تكون أرقاماً موجبة.');
  if (!ACTIVITY[activity]) throw new Error('مستوى النشاط غير معروف.');
  const bmr = 10 * w + 6.25 * h - 5 * a + (gender === 'female' ? -161 : 5);
  const tdee = bmr * ACTIVITY[activity];
  return {
    text: `BMR: ${bmr.toFixed(0)} سعرة/يوم\nTDEE (نشاط ${activity}): ${tdee.toFixed(0)} سعرة/يوم`,
    bmr: Math.round(bmr), tdee: Math.round(tdee),
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'bmr-calculator', run, actionLabel: 'احسب', swapFrom: false,
      textLabel: 'العمر',
      fields: [
        {
          type: 'select', id: 'gender', label: 'الجنس', value: 'male',
          options: [{ value: 'male', label: 'ذكر' }, { value: 'female', label: 'أنثى' }],
        },
        { type: 'input', id: 'heightCm', label: 'الطول (سم)' },
        { type: 'input', id: 'weightKg', label: 'الوزن (كجم)' },
        {
          type: 'select', id: 'activity', label: 'مستوى النشاط', value: 'moderate',
          options: [
            { value: 'sedentary', label: 'قليل الحركة' }, { value: 'light', label: 'خفيف' },
            { value: 'moderate', label: 'متوسط' }, { value: 'high', label: 'عالٍ' }, { value: 'athlete', label: 'رياضي' },
          ],
        },
      ],
    });
  },
};
