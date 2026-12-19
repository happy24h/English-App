'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { getTopicBySlug, getVocabularies } from '../../../lib/data/repository';
import { STATUS_CLASSES, STATUS_LABELS } from '../../../lib/labels';
import { speakEnglish } from '../../../lib/speech';
import { getStatus, isDue, useProgressStore } from '../../../lib/store/progress-store';

const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
const PAGE_SIZE = 30;

export default function TopicPage() {
  const { slug } = useParams<{ slug: string }>();
  const topicQuery = useQuery({
    queryKey: ['topic', slug],
    queryFn: () => getTopicBySlug(slug),
  });
  const wordsQuery = useQuery({
    queryKey: ['vocabularies', { topicSlug: slug }],
    queryFn: () => getVocabularies({ topicSlug: slug }),
  });
  const records = useProgressStore((state) => state.records);
  const [level, setLevel] = useState('all');
  const [dueOnly, setDueOnly] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const words = wordsQuery.data ?? [];
  const filteredWords = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return words.filter((word) => {
      const matchesLevel = level === 'all' || word.level === level;
      const matchesDue = !dueOnly || isDue(records[word.id]);
      const matchesSearch = !query || [word.word, word.meaning, word.phonetic].some((value) => value.toLocaleLowerCase().includes(query));
      return matchesLevel && matchesDue && matchesSearch;
    });
  }, [words, level, dueOnly, search, records]);
  const pageCount = Math.max(1, Math.ceil(filteredWords.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visibleWords = filteredWords.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [level, dueOnly, search]);

  if (topicQuery.isLoading || wordsQuery.isLoading) {
    return <p className="text-slate-500">Đang tải từ vựng...</p>;
  }
  if (topicQuery.isError || wordsQuery.isError) {
    return <p className="text-red-600">Không tải được chủ đề. Vui lòng thử lại.</p>;
  }
  if (!topicQuery.data) {
    return <p className="text-red-600">Không tìm thấy chủ đề.</p>;
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{topicQuery.data.name}</h1>
          <p className="text-sm text-slate-600">{topicQuery.data.description}</p>
        </div>
        <div className="flex gap-2">
          <Link href={`/topics/${slug}/flashcards`} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
            Flashcards
          </Link>
          <Link href={`/topics/${slug}/quiz`} className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:border-indigo-400">
            Quiz
          </Link>
        </div>
      </div>

      {words.length === 0 ? (
        <div className="rounded-xl border bg-white p-6 text-center dark:bg-slate-900">
          <p className="text-slate-600">Chủ đề này chưa có từ vựng.</p>
          <Link href={`/topics/${slug}/flashcards`} className="mt-4 inline-flex rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
            Bắt đầu học ngay
          </Link>
        </div>
      ) : (
        <>
          <div className="grid gap-3 rounded-xl border bg-white p-4 sm:grid-cols-[minmax(0,1fr)_auto_auto] dark:bg-slate-900">
            <label className="space-y-1 text-sm font-medium">
              <span>Tìm từ</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Từ tiếng Anh hoặc nghĩa tiếng Việt"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <label className="space-y-1 text-sm font-medium">
              <span>CEFR</span>
              <select
                value={level}
                onChange={(event) => setLevel(event.target.value)}
                className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="all">Tất cả cấp độ</option>
                {CEFR_LEVELS.map((cefrLevel) => <option key={cefrLevel} value={cefrLevel}>{cefrLevel}</option>)}
              </select>
            </label>
            <label className="flex items-center gap-2 self-end rounded-lg px-1 py-2 text-sm">
              <input type="checkbox" checked={dueOnly} onChange={(event) => setDueOnly(event.target.checked)} className="size-4 accent-indigo-600" />
              Chỉ từ cần ôn
            </label>
          </div>

          {filteredWords.length === 0 ? (
            <p className="rounded-xl border bg-white p-5 text-center text-slate-600 dark:bg-slate-900">
              Không tìm thấy từ phù hợp. Hãy thử đổi bộ lọc hoặc từ khóa.
            </p>
          ) : (
            <ul className="divide-y rounded-xl border bg-white dark:bg-slate-900">
              {visibleWords.map((word) => {
            const status = getStatus(records[word.id]);
            return (
              <li key={word.id} className="space-y-1 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-lg font-semibold">{word.word}</span>
                  <button
                    type="button"
                    onClick={() => speakEnglish(word.word)}
                    aria-label={`Nghe phát âm từ ${word.word}`}
                    title="Nghe phát âm tiếng Anh chậm, rõ hơn"
                    className="rounded p-1 text-indigo-700 hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600 dark:text-indigo-300 dark:hover:bg-slate-800"
                  >
                    <span aria-hidden="true">🔊</span>
                  </button>
                  <span className="text-sm text-slate-500">{word.phonetic}</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-xs">{word.level}</span>
                  <span className={`rounded px-2 py-0.5 text-xs ${STATUS_CLASSES[status]}`}>
                    {STATUS_LABELS[status]}
                  </span>
                </div>
                <p className="text-sm">{word.meaning}</p>
                <p className="text-sm italic text-slate-600">“{word.example}”</p>
                <p className="text-sm text-slate-500">{word.exampleTranslation}</p>
              </li>
            );
          })}
            </ul>
          )}
          {filteredWords.length > PAGE_SIZE && (
            <nav aria-label="Phân trang từ vựng" className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-600">
                Trang {currentPage}/{pageCount} · {filteredWords.length} từ
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPage((value) => Math.max(1, value - 1))}
                  disabled={currentPage === 1}
                  className="rounded-lg border bg-white px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-900"
                >
                  Trước
                </button>
                <button
                  type="button"
                  onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
                  disabled={currentPage === pageCount}
                  className="rounded-lg border bg-white px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-900"
                >
                  Tiếp
                </button>
              </div>
            </nav>
          )}
        </>
      )}
    </section>
  );
}
