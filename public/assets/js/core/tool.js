import { settings, store } from './store.js';
import { toast, copyText, downloadBlob, downloadText } from './ui.js';
import { recordUsage } from './history.js';
import { loadRegistry } from './registry.js';

export function createContext(slug) {
  return {
    slug,
    settings,
    store,
    toast,
    copy: copyText,
    downloadBlob,
    downloadText,
    async tool() {
      const registry = await loadRegistry();
      return registry.tools.find((t) => t.slug === slug);
    },
    recordUsage() {
      recordUsage(slug);
    },
    downloadName(base, ext) {
      const date = new Date().toISOString().slice(0, 10);
      return `shathaya-${base}-${date}.${ext}`;
    },
  };
}

export async function mountTool(slug, root) {
  let mod;
  try {
    mod = await import(`/assets/js/tools/${slug}.js`);
  } catch (e) {
    root.textContent = 'تعذر تحميل منطق الأداة. حدّث الصفحة ثم أعد المحاولة.';
    return;
  }
  const def = mod.default;
  if (!def || typeof def.mount !== 'function') {
    root.textContent = 'منطق الأداة غير صالح.';
    return;
  }
  try {
    await def.mount(root, createContext(slug));
  } catch (e) {
    root.textContent = 'حدث خطأ غير متوقع أثناء تجهيز الأداة. أعد تحميل الصفحة.';
  }
}
