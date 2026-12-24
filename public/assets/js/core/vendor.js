const sources = {
  pdf: { file: 'pdf-lib.min.js', global: 'PDFLib' },
  qrcode: { file: 'qrcode.js', global: 'qrcode' },
  jsqr: { file: 'jsQR.js', global: 'jsQR' },
  barcode: { file: 'JsBarcode.all.min.js', global: 'JsBarcode' },
  zip: { file: 'jszip.min.js', global: 'JSZip' },
};

const promises = new Map();

export async function loadVendor(name) {
  const source = sources[name];
  if (!source) throw new Error('مكتبة غير معروفة: ' + name);
  if (globalThis[source.global]) return globalThis[source.global];
  if (promises.has(name)) return promises.get(name);
  const url = new URL('../../vendor/' + source.file, import.meta.url).href;
  const promise = (async () => {
    if (typeof document !== 'undefined') {
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = url;
        script.async = true;
        script.onload = resolve;
        script.onerror = () => reject(new Error('تعذر تحميل المكتبة المحلية: ' + name));
        document.head.appendChild(script);
      });
      if (!globalThis[source.global]) throw new Error('المكتبة المحلية لا توفر الواجهة المتوقعة: ' + name);
      return globalThis[source.global];
    }
    const module = await import(url);
    const value = globalThis[source.global] || module.default || module;
    if (!value) throw new Error('تعذر تحميل المكتبة المحلية: ' + name);
    return value;
  })();
  promises.set(name, promise);
  try {
    return await promise;
  } catch (error) {
    promises.delete(name);
    throw error;
  }
}
