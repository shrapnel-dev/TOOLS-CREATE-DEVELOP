import { mountTextTool } from '../core/tool-ui.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function run({ seed = 42 }) {
  const s = Number(seed);
  if (!Number.isFinite(s)) throw new Error('البذرة يجب أن تكون رقماً.');
  const random = mulberry32(s);
  const points = [];
  const count = 8;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const radius = 60 + random() * 40;
    points.push({ x: 100 + Math.cos(angle) * radius, y: 100 + Math.sin(angle) * radius });
  }
  let path = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i <= count; i++) {
    const current = points[i % count];
    const next = points[(i + 1) % count];
    const cx = (current.x + next.x) / 2 + (random() - 0.5) * 30;
    const cy = (current.y + next.y) / 2 + (random() - 0.5) * 30;
    path += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${current.x.toFixed(1)} ${current.y.toFixed(1)}`;
  }
  path += ' Z';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path d="${path}" fill="#0E7C66"/></svg>`;
  return { text: svg, svg, valid: svg.startsWith('<svg') && svg.includes('</svg>') };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'svg-blob', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'ولّد', swapFrom: false,
      textLabel: 'بذرة عشوائية',
      fields: [{ type: 'input', id: 'seed', label: 'البذرة', inputType: 'number', value: 42 }],
    });
  },
};
