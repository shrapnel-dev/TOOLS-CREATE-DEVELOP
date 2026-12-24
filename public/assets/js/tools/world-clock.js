import { mountFileTool } from '../core/file-ui.js';

export function run({ timeZone = 'UTC', now = '2024-01-01T00:00:00Z' }) {
  const date = new Date(now);
  if (Number.isNaN(date.getTime())) throw new Error('تاريخ/وقت غير صالح.');
  try {
    const time = new Intl.DateTimeFormat('ar', { timeZone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(date);
    const dateText = new Intl.DateTimeFormat('ar', { timeZone, dateStyle: 'full' }).format(date);
    return { text: `${timeZone}\n${dateText}\n${time}`, time, timeZone };
  } catch (error) { throw new Error('منطقة الزمن Intl غير مدعومة.'); }
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'world-clock', hideFile: true, requiredFiles: false,
      fields: [{ type: 'input', id: 'timeZone', label: 'منطقة Intl مثل Asia/Riyadh', value: 'Asia/Riyadh', dir: 'ltr' }],
      run: ({ timeZone }) => run({ timeZone, now: new Date().toISOString() }),
    });
  },
};
