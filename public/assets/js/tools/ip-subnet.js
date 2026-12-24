import { mountTextTool } from '../core/tool-ui.js';

function ipToInt(ip) {
  const parts = ip.split('.');
  if (parts.length !== 4) return null;
  const nums = parts.map(Number);
  if (nums.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
  return nums.reduce((acc, n) => (acc << 8) | n, 0) >>> 0;
}

export function run({ text, cidr = 24 }) {
  if (!text || !text.trim()) throw new Error('أدخل عنوان IP أولاً.');
  const ip = ipToInt(text.trim());
  if (ip === null) throw new Error('عنوان IPv4 غير صالح.');
  const bits = Number(cidr);
  if (!Number.isInteger(bits) || bits < 0 || bits > 32) throw new Error('CIDR يجب أن يكون بين 0 و 32.');
  const mask = bits === 0 ? 0 : (0xFFFFFFFF << (32 - bits)) >>> 0;
  const network = (ip & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const toIp = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
  const total = Math.pow(2, 32 - bits);
  const hosts = bits >= 31 ? total : total - 2;
  return {
    text: `الشبكة: ${toIp(network)}/${bits}\nالبث: ${toIp(broadcast)}\nنطاق المضيفين: ${toIp(network + 1)} - ${toIp(broadcast - 1)}\nعدد المضيفين: ${hosts}`,
    network: toIp(network), broadcast: toIp(broadcast), hosts,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'ip-subnet', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'احسب', swapFrom: false,
      textLabel: 'عنوان IP',
      fields: [{ type: 'input', id: 'cidr', label: 'CIDR', inputType: 'number', value: 24, min: 0, max: 32 }],
    });
  },
};
