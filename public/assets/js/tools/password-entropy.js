import { mountTextTool } from '../core/tool-ui.js';

function formatDuration(seconds) {
  if (seconds < 60) return `${Math.round(seconds)} ثانية`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} دقيقة`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} ساعة`;
  if (seconds < 31536000) return `${Math.round(seconds / 86400)} يوم`;
  return `${Math.round(seconds / 31536000).toLocaleString('en')} سنة`;
}

export function run({ text }) {
  if (!text) throw new Error('أدخل كلمة مرور أولاً.');
  let charset = 0;
  if (/[a-z]/.test(text)) charset += 26;
  if (/[A-Z]/.test(text)) charset += 26;
  if (/\d/.test(text)) charset += 10;
  if (/[^a-zA-Z0-9]/.test(text)) charset += 33;
  if (!charset) charset = 26;
  const entropyBits = text.length * Math.log2(charset);
  const averageGuesses = Math.pow(2, entropyBits / 2);
  const crackSeconds = averageGuesses / 1e10;
  return {
    text: `العشوائية التقديرية: ${Math.round(entropyBits * 10) / 10} بت\nزمن الكسر الافتراضي (10 مليار تخمين/ث): ${formatDuration(crackSeconds)}`,
    entropyBits: Math.round(entropyBits * 10) / 10,
    crackSeconds,
  };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'password-entropy', run, inputDir: 'ltr', outputDir: 'ltr', actionLabel: 'احسب' });
  },
};
