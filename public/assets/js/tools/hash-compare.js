import { mountTextTool } from '../core/tool-ui.js';

function constantTimeEqual(a, b) {
  const max = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < max; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

export function run({ a, b }) {
  if (a === undefined || b === undefined) throw new Error('أدخل الهاشين للمقارنة.');
  const equal = constantTimeEqual(String(a), String(b));
  return { text: equal ? 'متطابقان ✓' : 'غير متطابقين', equal };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'hash-compare', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'قارن',
      textLabel: 'الهاش الأول',
      fields: [{ type: 'textarea', id: 'b', label: 'الهاش الثاني', dir: 'ltr', rows: 3 }],
    });
  },
};
