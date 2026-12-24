import { mountTextTool } from '../core/tool-ui.js';

export function run({ shape = 'circle', value = 50 }) {
  const v = Number(value);
  if (!Number.isFinite(v) || v <= 0 || v > 100) throw new Error('القيمة يجب أن تكون بين 0 و 100%.');
  let css;
  if (shape === 'circle') css = `clip-path: circle(${v}% at 50% 50%);`;
  else if (shape === 'ellipse') css = `clip-path: ellipse(${v}% ${Math.round(v / 2)}% at 50% 50%);`;
  else if (shape === 'polygon') {
    const points = [];
    for (let i = 0; i < 5; i++) {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      const outer = i % 2 === 0;
      const radius = outer ? v : v / 2;
      points.push(`${50 + Math.cos(angle) * radius}% ${50 + Math.sin(angle) * radius}%`);
    }
    css = `clip-path: polygon(${points.join(', ')});`;
  } else throw new Error('شكل غير مدعوم.');
  return { text: css, css, valid: css.startsWith('clip-path:') };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'clip-path-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'الحجم (%)',
      fields: [
        {
          type: 'select', id: 'shape', label: 'الشكل', value: 'circle',
          options: [{ value: 'circle', label: 'دائرة' }, { value: 'ellipse', label: 'بيضاوي' }, { value: 'polygon', label: 'مضلع نجمي' }],
        },
        { type: 'input', id: 'value', label: 'الحجم %', inputType: 'number', value: 50, min: 1, max: 100 },
      ],
    });
  },
};
