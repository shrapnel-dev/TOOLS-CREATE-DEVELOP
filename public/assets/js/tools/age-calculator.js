import { mountTextTool } from '../core/tool-ui.js';

export function run({ birth }) {
  if (!birth) throw new Error('أدخل تاريخ الميلاد أولاً.');
  const birthDate = new Date(birth + 'T00:00:00Z');
  if (isNaN(birthDate.getTime())) throw new Error('تاريخ الميلاد غير صالح. استخدم صيغة YYYY-MM-DD.');
  const now = new Date();
  const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  if (birthDate > today) throw new Error('تاريخ الميلاد في المستقبل.');
  let years = today.getUTCFullYear() - birthDate.getUTCFullYear();
  let months = today.getUTCMonth() - birthDate.getUTCMonth();
  let days = today.getUTCDate() - birthDate.getUTCDate();
  if (days < 0) {
    months--;
    const prevMonth = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 0));
    days += prevMonth.getUTCDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  const totalDays = Math.floor((today - birthDate) / 86400000);
  const nextBirthday = new Date(Date.UTC(today.getUTCFullYear(), birthDate.getUTCMonth(), birthDate.getUTCDate()));
  if (nextBirthday < today) nextBirthday.setUTCFullYear(nextBirthday.getUTCFullYear() + 1);
  return {
    text: `العمر: ${years} سنة و ${months} شهر و ${days} يوم\nإجمالي الأيام: ${totalDays}\nعيد الميلاد القادم: ${nextBirthday.toISOString().slice(0, 10)}`,
    years, months, days, totalDays,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'age-calculator', run, actionLabel: 'احسب', swapFrom: false,
      textLabel: 'تاريخ الميلاد (YYYY-MM-DD)',
    });
  },
};
