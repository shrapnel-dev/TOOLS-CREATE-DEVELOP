import { mountTextTool } from '../core/tool-ui.js';

export function run({ text }) {
  if (!text || !text.trim()) throw new Error('أدخل نصاً أولاً.');
  const words = text.trim().split(/\s+/).length;
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, '').length;
  const sentences = text.split(/[.!?؟\n]+/).filter((s) => s.trim()).length;
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim()).length;
  const readingSeconds = Math.round((words / 200) * 60);
  const text2 = [
    `الكلمات: ${words}`,
    `الحروف (مع الفراغ): ${characters}`,
    `الحروف (بدون فراغ): ${charactersNoSpaces}`,
    `الجمل: ${sentences}`,
    `الفقرات: ${paragraphs}`,
    `زمن القراءة التقريبي (200 كلمة/دقيقة): ${readingSeconds} ثانية`,
  ].join('\n');
  return { text: text2, words, characters, charactersNoSpaces, sentences, paragraphs, readingSeconds };
}

export default {
  mount(root, ctx) {
    mountTextTool(root, ctx, { slug: 'word-counter', run, actionLabel: 'احسب', outputLabel: 'الإحصاءات' });
  },
};
