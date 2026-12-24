import { mountTextTool } from '../core/tool-ui.js';
import { parseColor, rgbToHex } from '../core/color.js';

export function run({ bg = '#0E7C66', color = '#FFFFFF', radius = 8, paddingX = 20, paddingY = 10, border = 'none' }) {
  const bgRgb = parseColor(bg);
  const textRgb = parseColor(color);
  if (!bgRgb || !textRgb) throw new Error('ألوان الزر غير صالحة (HEX).');
  const r = Number(radius);
  const px = Number(paddingX);
  const py = Number(paddingY);
  if (![r, px, py].every((n) => Number.isFinite(n) && n >= 0)) throw new Error('القياسات يجب أن تكون أرقاماً غير سالبة.');
  const css = `.btn-custom {\n  background: ${rgbToHex(bgRgb)};\n  color: ${rgbToHex(textRgb)};\n  border: ${border};\n  border-radius: ${r}px;\n  padding: ${py}px ${px}px;\n  cursor: pointer;\n}`;
  return { text: css, css };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'button-generator', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'لون الخلفية',
      fields: [
        { type: 'input', id: 'color', label: 'لون النص', value: '#FFFFFF' },
        { type: 'input', id: 'radius', label: 'انحناء الحواف', inputType: 'number', value: 8 },
        { type: 'input', id: 'paddingX', label: 'الحشو الأفقي', inputType: 'number', value: 20 },
        { type: 'input', id: 'paddingY', label: 'الحشو الرأسي', inputType: 'number', value: 10 },
      ],
    });
  },
};
