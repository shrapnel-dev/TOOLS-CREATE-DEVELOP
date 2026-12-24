import { mountTextTool } from '../core/tool-ui.js';

export function run({ investment, annualReturn }) {
  const inv = Number(investment);
  const ret = Number(annualReturn);
  if (!Number.isFinite(inv) || !Number.isFinite(ret) || inv <= 0 || ret <= 0) throw new Error('الاستثمار والعائد يجب أن يكونا أرقاماً موجبة.');
  const roi = (ret / inv) * 100;
  const payback = inv / ret;
  return { text: `العائد على الاستثمار: ${roi.toFixed(2)}% سنوياً\nسنوات الاسترداد: ${payback.toFixed(2)}`, roi: Math.round(roi * 100) / 100, paybackYears: Math.round(payback * 100) / 100 };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'roi-calculator', run, actionLabel: 'احسب', swapFrom: false,
      textLabel: 'قيمة الاستثمار',
      fields: [{ type: 'input', id: 'annualReturn', label: 'العائد السنوي' }],
    });
  },
};
