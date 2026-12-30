import chapter1 from './chapters/chapter1.js';
import chapter2 from './chapters/chapter2.js';
import chapter3 from './chapters/chapter3.js';

export const BASE_CHAPTERS = [chapter1, chapter2, chapter3];

export function getOrderedChapters(ch2FocusMode = false) {
  if (!ch2FocusMode) return BASE_CHAPTERS;
  return [chapter2, chapter1, chapter3];
}

export function findTopicById(chapters, topicId) {
  for (const ch of chapters) {
    const t = ch.topics.find((item) => item.id === topicId);
    if (t) return { chapter: ch, topic: t };
  }
  const firstCh = chapters[0];
  return { chapter: firstCh, topic: firstCh.topics[0] };
}

export function flattenTopics(chapters) {
  return chapters.flatMap((ch) => ch.topics);
}
