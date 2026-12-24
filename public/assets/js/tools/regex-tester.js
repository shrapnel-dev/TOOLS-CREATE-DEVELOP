import { mountTextTool } from '../core/tool-ui.js';

const TOKEN_HELP = [
  ['\\d', 'رقم'], ['\\w', 'حرف أو رقم أو _'], ['\\s', 'فراغ'], ['.', 'أي حرف'],
  ['+', 'تكرار مرة أو أكثر'], ['*', 'تكرار صفر أو أكثر'], ['?', 'اختياري'],
  ['^', 'بداية النص'], ['$', 'نهاية النص'], ['|', 'أو'], ['[a-z]', 'نطاق حروف'],
];

export function run({ pattern, text = '', flags = 'g' }) {
  if (!pattern) throw new Error('أدخل نمط Regex أولاً.');
  let regex;
  try {
    regex = new RegExp(pattern, flags.includes('g') ? flags : flags + 'g');
  } catch (e) {
    throw new Error('نمط Regex غير صالح. تحقق من الأقواس ثم أعد المحاولة.');
  }
  const matches = [...String(text).matchAll(regex)].map((m) => ({
    match: m[0], index: m.index, groups: m.slice(1),
  }));
  const used = TOKEN_HELP.filter(([token]) => pattern.includes(token)).map(([, help]) => help);
  const lines = [
    `عدد التطابقات: ${matches.length}`,
    ...matches.map((m) => `#${m.index + 1} @${m.index}: "${m.match}"${m.groups.length ? ' المجموعات: ' + JSON.stringify(m.groups) : ''}`),
    '',
    used.length ? 'شرح العناصر المستخدمة: ' + used.join('، ') : 'لا عناصر شرح معروفة في النمط',
  ];
  return { text: lines.join('\n'), matches, count: matches.length };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, {
      slug: 'regex-tester', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'جرّب',
      textLabel: 'النص للاختبار',
      fields: [
        { type: 'input', id: 'pattern', label: 'نمط Regex' },
        { type: 'input', id: 'flags', label: 'العلامات', value: 'g' },
      ],
    });
  },
};
