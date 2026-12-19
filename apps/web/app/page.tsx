'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { getTopics, getVocabularies } from '../lib/data/repository';
import { getStatus, isDue, useProgressStore } from '../lib/store/progress-store';

function TopicSkeleton() {
  return (
    <li aria-hidden="true" className="animate-pulse rounded-xl border bg-white p-5 shadow-sm dark:bg-slate-900">
      <div className="h-5 w-2/5 rounded bg-slate-200 dark:bg-slate-700" />
      <div className="mt-3 h-4 w-4/5 rounded bg-slate-100 dark:bg-slate-800" />
      <div className="mt-2 h-4 w-3/5 rounded bg-slate-100 dark:bg-slate-800" />
      <div className="mt-5 h-3 w-1/4 rounded bg-slate-200 dark:bg-slate-700" />
    </li>
  );
}

export default function HomePage() {
  const { data: topics, isLoading: topicsLoading, isError: topicsError } = useQuery({
    queryKey: ['topics'],
    queryFn: getTopics,
  });
  const { data: vocabulary, isLoading: vocabularyLoading } = useQuery({
    queryKey: ['vocabularies'],
    queryFn: () => getVocabularies(),
  });
  const records = useProgressStore((state) => state.records);

  const masteredCount = vocabulary?.filter((word) => getStatus(records[word.id]) === 'MASTERED').length ?? 0;
  const totalCount = vocabulary?.length ?? 0;
  const progressPercent = totalCount ? Math.round((masteredCount / totalCount) * 100) : 0;
  const isLoading = topicsLoading || vocabularyLoading;

  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold">Chọn chủ đề để học</h1>
          <p className="text-sm text-slate-600">Mỗi chủ đề có danh sách từ, flashcards và quiz riêng.</p>
        </div>

        <section aria-label="Tiến độ học toàn ứng dụng" className="rounded-xl border bg-white p-4 shadow-sm dark:bg-slate-900">
          <div className="mb-2 flex items-center justify-between gap-3 text-sm">
            <span className="font-medium">Tiến độ thành thạo</span>
            {vocabularyLoading ? (
              <span aria-label="Đang tải tiến độ" className="h-4 w-20 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
            ) : (
              <span className="text-slate-600">{masteredCount} / {totalCount} từ · {progressPercent}%</span>
            )}
          </div>
          <div
            className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
            role="progressbar"
            aria-label="Tỷ lệ từ đã thành thạo"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercent}
          >
            <div className="h-full rounded-full bg-indigo-600 transition-[width]" style={{ width: `${progressPercent}%` }} />
          </div>
        </section>
      </div>

      {topicsError && <p role="alert" className="text-red-600">Không tải được chủ đề.</p>}

      {isLoading ? (
        <ul aria-label="Đang tải chủ đề" aria-busy="true" className="grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 4 }, (_, index) => <TopicSkeleton key={index} />)}
        </ul>
      ) : topicsError ? null : topics?.length ? (
        <ul className="grid gap-4 sm:grid-cols-2">
          {topics.map((topic) => {
            const topicVocabulary = vocabulary?.filter((word) => word.topicSlug === topic.slug) ?? [];
            const dueCount = topicVocabulary.filter((word) => isDue(records[word.id])).length;

            return (
              <li key={topic.slug}>
                <Link
                  href={`/topics/${topic.slug}`}
                  className="block rounded-xl border bg-white p-5 shadow-sm transition hover:border-indigo-400 hover:shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-slate-900"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-lg font-semibold">{topic.name}</h2>
                    {dueCount > 0 && (
                      <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-200">
                        {dueCount} từ cần ôn hôm nay
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{topic.description}</p>
                  <p className="mt-3 text-xs font-medium text-indigo-600">{topic.vocabularyCount} từ</p>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="rounded-xl border bg-white p-6 text-center dark:bg-slate-900">
          <h2 className="font-semibold">Chưa có chủ đề học</h2>
          <p className="mt-2 text-sm text-slate-600">Thêm dữ liệu mẫu để bắt đầu học từ vựng.</p>
          <code className="mt-4 inline-block rounded bg-slate-100 px-3 py-2 text-sm dark:bg-slate-800">pnpm --filter @english-app/database seed</code>
        </div>
      )}
    </section>
  );
}
