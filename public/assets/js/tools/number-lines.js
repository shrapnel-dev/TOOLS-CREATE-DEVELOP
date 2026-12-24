import { mountTextTool } from '../core/tool-ui.js';

export function run({ text, start = 1, step = 1, format = 'plain' }) {
  if (!text) throw new Error('أدخل نصاً أولاً.');
  const first = Number(start);
  const delta = Number(step);
  if (!Number.isFinite(first) || !Number.isFinite(delta) || delta === 0) {
    throw new Error('البداية والخطوة يجب أن تكونا أرقاماً والخطوة غير صفر.');
  }
  const lines = text.split(/\r?\n/);
  return lines.map((line, index) => {
    const n = first + index * delta;
    if (format === 'brackets') return `[${n}] ${line}`;
    if (format === 'dots') return `${n}) ${line}`;
    return `${n}. ${line}`;
  }).join('\n');
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'number-lines', run,
      fields: [
        { type: 'input', id: 'start', label: 'البداية', value: 1 },
        { type: 'input', id: 'step', label: 'الخطوة', value: 1 },
        {
          type: 'select', id: 'format', label: 'الصيغة', value: 'plain',
          options: [
            { value: 'plain', label: '1. نص' }, { value: 'brackets', label: '[1] نص' }, { value: 'dots', label: '1) نص' },
          ],
        },
      ],
    });
  },
};
