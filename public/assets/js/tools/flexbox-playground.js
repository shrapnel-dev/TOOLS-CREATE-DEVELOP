import { mountTextTool } from '../core/tool-ui.js';

export function run({ direction = 'row', wrap = 'nowrap', justify = 'flex-start', align = 'stretch', gap = 16 }) {
  const g = Number(gap);
  if (!Number.isFinite(g) || g < 0) throw new Error('الفراغ يجب أن يكون رقماً موجباً.');
  const allowed = {
    direction: ['row', 'row-reverse', 'column', 'column-reverse'],
    wrap: ['nowrap', 'wrap', 'wrap-reverse'],
    justify: ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly'],
    align: ['stretch', 'flex-start', 'flex-end', 'center', 'baseline'],
  };
  for (const [key, value] of Object.entries({ direction, wrap, justify, align })) {
    if (!allowed[key].includes(value)) throw new Error(`قيمة ${key} غير مدعومة.`);
  }
  const css = `display: flex;\nflex-direction: ${direction};\nflex-wrap: ${wrap};\njustify-content: ${justify};\nalign-items: ${align};\ngap: ${g}px;`;
  return { text: css, css };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'flexbox-playground', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'اتجاه Flex',
      fields: [
        {
          type: 'select', id: 'direction', label: 'الاتجاه', value: 'row',
          options: ['row', 'row-reverse', 'column', 'column-reverse'].map((v) => ({ value: v, label: v })),
        },
        {
          type: 'select', id: 'justify', label: 'محاذاة رئيسية', value: 'flex-start',
          options: ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly'].map((v) => ({ value: v, label: v })),
        },
        { type: 'input', id: 'gap', label: 'الفراغ (px)', inputType: 'number', value: 16 },
      ],
    });
  },
};
