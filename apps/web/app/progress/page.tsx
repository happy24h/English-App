'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { getTopics, getVocabularies } from '../../lib/data/repository';
import { STATUS_CLASSES, STATUS_LABELS } from '../../lib/labels';
import type { ProgressStatus } from '../../lib/sm2';
import { getStatus, isDue, useProgressStore } from '../../lib/store/progress-store';

const STATUS_ORDER: ProgressStatus[] = ['MASTERED', 'REVIEW', 'LEARNING', 'NEW'];

export default function ProgressPage() {
  const { data: topics } = useQuery({ queryKey: ['topics'], queryFn: getTopics });
  const { data: words } = useQuery({
    queryKey: ['vocabularies'],
    queryFn: () => getVocabularies(),
  });
  const records = useProgressStore((s) => s.records);
  const reset = useProgressStore((s) => s.reset);

  const stats = { total: 0, MASTERED: 0, REVIEW: 0, LEARNING: 0, NEW: 0, due: 0 };

  if (words) {
    stats.total = words.length;
    for (const w of words) {
      const rec = records[w.id];
      stats[getStatus(rec)]++;
      if (isDue(rec)) stats.due++;
    }
  }

  const pct = stats.total ? Math.round((stats.MASTERED / stats.total) * 100) : 0;

  function handleReset() {
    if (window.confirm('Reset toàn bộ tiến độ? Hành động này không thể hoàn tác.')) reset();
  }

  return (
    <section className="space-y-8">
      <h1 className="text-2xl font-bold">Tiến độ học</h1>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATUS_ORDER.map((status) => (
          <div key={status} className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{STATUS_LABELS[status]}</p>
            <p className="mt-1 text-3xl font-bold">{stats[status]}</p>
            <span className={`mt-2 inline-block rounded px-2 py-0.5 text-xs ${STATUS_CLASSES[status]}`}>
              {STATUS_LABELS[status]}
            </span>
          </div>
        ))}
      </div>

      {/* Overall progress bar */}
      <div className="rounded-xl border bg-white p-5 shadow-sm space-y-3">
        <div className="flex justify-between text-sm">
          <span className="font-medium">Tổng tiến độ</span>
          <span className="text-slate-600">
            {stats.MASTERED} / {stats.total} từ ({pct}%)
          </span>
        </div>
        <div className="h-3 w-full rounded-full bg-slate-100">
          <div
            className="h-3 rounded-full bg-emerald-500 transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
        {stats.due > 0 && (
          <p className="text-sm font-medium text-indigo-600">{stats.due} từ cần ôn hôm nay</p>
        )}
      </div>

      {/* Per-topic breakdown */}
      {topics && words && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Theo chủ đề</h2>
          <ul className="divide-y rounded-xl border bg-white">
            {topics.map((topic) => {
              const topicWords = words.filter((w) => w.topicSlug === topic.slug);
              const mastered = topicWords.filter(
                (w) => getStatus(records[w.id]) === 'MASTERED',
              ).length;
              const pctTopic = topicWords.length
                ? Math.round((mastered / topicWords.length) * 100)
                : 0;
              const due = topicWords.filter((w) => isDue(records[w.id])).length;

              return (
                <li key={topic.slug} className="flex items-center gap-4 p-4">
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex justify-between text-sm">
                      <Link
                        href={`/topics/${topic.slug}`}
                        className="font-medium hover:text-indigo-600 truncate"
                      >
                        {topic.name}
                      </Link>
                      <span className="shrink-0 text-slate-500 ml-2">
                        {mastered}/{topicWords.length}
                        {due > 0 && (
                          <span className="ml-1 text-indigo-500">· {due} ôn</span>
                        )}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${pctTopic}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Link
                      href={`/topics/${topic.slug}/flashcards`}
                      className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
                    >
                      Flashcards
                    </Link>
                    <Link
                      href={`/topics/${topic.slug}/quiz`}
                      className="rounded-lg border px-3 py-1.5 text-xs font-medium hover:border-indigo-400"
                    >
                      Quiz
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="flex justify-end">
        <button
          onClick={handleReset}
          className="rounded-lg border border-red-200 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
        >
          Reset tiến độ
        </button>
      </div>
    </section>
  );
}
