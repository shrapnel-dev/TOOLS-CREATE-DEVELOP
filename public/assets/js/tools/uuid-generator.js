import { mountTextTool } from '../core/tool-ui.js';

export function run({ count = 1 }) {
  const n = Number(count);
  if (!Number.isInteger(n) || n < 1 || n > 1000) throw new Error('العدد يجب أن يكون بين 1 و 1000.');
  const ids = Array.from({ length: n }, () => crypto.randomUUID());
  const valid = ids.every((id) => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id));
  return { text: ids.join('\n'), count: n, ids, valid };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'uuid-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد',
      textLabel: 'عدد UUID (1-1000)', swapFrom: false,
      fields: [{ type: 'input', id: 'count', label: 'العدد', inputType: 'number', value: 1, min: 1, max: 1000 }],
    });
  },
};
