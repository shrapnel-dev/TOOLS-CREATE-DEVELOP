import { mountFileTool } from '../core/file-ui.js';

export function run({ seconds = 60, target = '', now = 0 }) {
  let remaining;
  if (target) {
    const end = new Date(target).getTime(); const current = Number(now) || Date.now();
    if (Number.isNaN(end)) throw new Error('تاريخ النهاية غير صالح.');
    remaining = Math.max(0, Math.ceil((end - current) / 1000));
  } else {
    remaining = Math.max(0, Math.ceil(Number(seconds)));
    if (!Number.isFinite(remaining)) throw new Error('المدة غير صالحة.');
  }
  const hours = Math.floor(remaining / 3600); const minutes = Math.floor((remaining % 3600) / 60); const secs = remaining % 60;
  const formatted = [hours, minutes, secs].map((value) => String(value).padStart(2, '0')).join(':');
  return { text: formatted, remaining, formatted, finished: remaining === 0 };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'countdown', hideFile: true, requiredFiles: false,
      fields: [{ type: 'input', id: 'seconds', label: 'المدة بالثواني', inputType: 'number', value: 60 }, { type: 'input', id: 'target', label: 'أو تاريخ النهاية', dir: 'ltr' }],
      run: (options) => run(options),
    });
  },
};
