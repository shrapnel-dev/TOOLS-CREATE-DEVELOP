import { mountFileTool } from '../core/file-ui.js';
import { secureRandomInt } from '../core/random.js';

export function run({ options = 'تفاحة,موز,برتقال', index = 0 }) {
  const list = Array.isArray(options) ? options.map((item) => String(item).trim()).filter(Boolean) : String(options).split(',').map((item) => item.trim()).filter(Boolean);
  if (list.length < 2) throw new Error('أدخل خيارين على الأقل مفصولين بفواصل.');
  const selected = Number(index);
  if (!Number.isInteger(selected) || selected < 0 || selected >= list.length) throw new Error('مؤشر الاختيار خارج القائمة.');
  return { text: list[selected], selected: list[selected], index: selected, options: list };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'random-picker', hideFile: true, requiredFiles: false,
      fields: [{ type: 'textarea', id: 'options', label: 'الخيارات مفصولة بفواصل', value: 'تفاحة,موز,برتقال' }],
      run: ({ options }) => run({ options, index: secureRandomInt(String(options).split(',').filter((item) => item.trim()).length) }),
    });
  },
};
