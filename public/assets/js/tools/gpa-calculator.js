import { mountTextTool } from '../core/tool-ui.js';

export function run({ text, scale = 4 }) {
  if (!text || !text.trim()) throw new Error('أدخل المواد بالصيغة: اسم,ساعات,درجة (سطر لكل مادة).');
  const maxGrade = Number(scale) === 5 ? 5 : 4;
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  let totalCredits = 0;
  let weighted = 0;
  for (const line of lines) {
    const parts = line.split(',');
    if (parts.length !== 3) throw new Error('سطر غير صالح: ' + line + ' — الصيغة: اسم,ساعات,درجة');
    const credits = Number(parts[1].trim());
    const grade = Number(parts[2].trim());
    if (!Number.isFinite(credits) || credits <= 0 || !Number.isFinite(grade) || grade < 0 || grade > maxGrade) {
      throw new Error('ساعات أو درجة خارج المدى في السطر: ' + line);
    }
    totalCredits += credits;
    weighted += credits * grade;
  }
  if (!totalCredits) throw new Error('لا مواد صالحة.');
  const gpa = weighted / totalCredits;
  return { text: `المعدل التراكمي (على ${maxGrade}): ${gpa.toFixed(2)}`, gpa: Math.round(gpa * 100) / 100, totalCredits };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'gpa-calculator', run, actionLabel: 'احسب', swapFrom: false,
      textLabel: 'المواد (اسم,ساعات,درجة) — سطر لكل مادة',
      fields: [{
        type: 'select', id: 'scale', label: 'السلم', value: 4,
        options: [{ value: 4, label: 'على 4' }, { value: 5, label: 'على 5' }],
      }],
    });
  },
};
