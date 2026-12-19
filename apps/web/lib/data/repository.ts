// Lớp truy cập dữ liệu cho UI. Hiện đọc từ seed cục bộ; khi có API NestJS,
// chỉ cần thay thân các hàm này bằng fetch tới /topics và /vocabularies.
import type { CefrLevel } from '@english-app/shared';
import { TOPICS, VOCABULARIES, type TopicSeed, type VocabularySeed } from './seed';

export type Topic = TopicSeed & { vocabularyCount: number };
export type Vocabulary = VocabularySeed;

export async function getTopics(): Promise<Topic[]> {
  return TOPICS.map((topic) => ({
    ...topic,
    vocabularyCount: VOCABULARIES.filter((v) => v.topicSlug === topic.slug).length,
  }));
}

export async function getTopicBySlug(slug: string): Promise<Topic | undefined> {
  const topics = await getTopics();
  return topics.find((t) => t.slug === slug);
}

export async function getVocabularies(filter: {
  topicSlug?: string;
  level?: CefrLevel;
} = {}): Promise<Vocabulary[]> {
  return VOCABULARIES.filter(
    (v) =>
      (!filter.topicSlug || v.topicSlug === filter.topicSlug) &&
      (!filter.level || v.level === filter.level),
  );
}

export async function getVocabularyByIds(ids: readonly string[]): Promise<Vocabulary[]> {
  const set = new Set(ids);
  return VOCABULARIES.filter((v) => set.has(v.id));
}
