import { mountFileTool } from '../core/file-ui.js';
import { code128Svg } from '../core/barcode.js';

export function run({ text = '', height = 80 }) {
  const svg = code128Svg(text, Number(height));
  return { text: svg, svg, valid: true };
}

export default {
  mount(root, ctx) {
    mountFileTool(root, ctx, {
      slug: 'barcode-generator', hideFile: true, requiredFiles: false,
      fields: [{ type: 'textarea', id: 'text', label: 'قيمة CODE128', dir: 'ltr' }, { type: 'input', id: 'height', label: 'ارتفاع الباركود', inputType: 'number', value: 80 }],
      run: async (options) => {
        const result = run(options);
        return { ...result, blob: new Blob([result.svg], { type: 'image/svg+xml' }), filename: 'shathaya-code128.svg' };
      },
    });
  },
};
