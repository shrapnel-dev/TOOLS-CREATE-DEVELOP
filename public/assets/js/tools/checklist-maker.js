import { taskRun, mountTaskTool } from '../core/tasks.js';

export function run(params) {
  return taskRun(params);
}

export default {
  mount(root, ctx) {
    mountTaskTool(root, ctx, { slug: 'checklist-maker', storageKey: 'sl:checklist', label: 'بند تدقيق جديد' });
  },
};
