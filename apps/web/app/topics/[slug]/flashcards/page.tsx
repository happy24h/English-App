'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { getVocabularies } from '../../../../lib/data/repository';
import { speakEnglish } from '../../../../lib/speech';
import type { Quality } from '../../../../lib/sm2';
import { isDue, useProgressStore } from '../../../../lib/store/progress-store';

export default function FlashcardsPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: words, isLoading } = useQuery({
    queryKey: ['vocabularies', { topicSlug: slug }],
    queryFn: () => getVocabularies({ topicSlug: slug }),
  });
  const records = useProgressStore((s) => s.records);
  const review = useProgressStore((s) => s.review);

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(false);

  if (isLoading) return <p className="text-slate-500">Đang tải...</p>;
  if (!words?.length) return <p className="text-slate-600">Chủ đề này chưa có từ vựng.</p>;

  // Từ đến hạn ôn lên trước
  const sorted = [...words].sort((a, b) => {
    const aDue = isDue(records[a.id]) ? 0 : 1;
    const bDue = isDue(records[b.id]) ? 0 : 1;
    return aDue - bDue;
  });

  if (done) {
    return (
      <section className="flex flex-col items-center gap-6 py-12">
        <p className="text-5xl">🎉</p>
        <h2 className="text-xl font-bold">Xong rồi!</h2>
        <p className="text-slate-600">Bạn đã ôn hết {sorted.length} flashcard.</p>
        <div className="flex gap-3">
          <button
            onClick={() => { setIndex(0); setFlipped(false); setDone(false); }}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Học lại
          </button>
          <Link
            href={`/topics/${slug}`}
            className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:border-indigo-400"
          >
            Về chủ đề
          </Link>
        </div>
      </section>
    );
  }

  const word = sorted[index];

  function handleRate(quality: Quality) {
    review(word.id, quality);
    if (index + 1 >= sorted.length) {
      setDone(true);
    } else {
      setIndex(index + 1);
      setFlipped(false);
    }
  }

  function speak() {
    speakEnglish(word.word);
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <Link href={`/topics/${slug}`} className="text-sm text-slate-600 hover:text-slate-900">
          ← Quay lại
        </Link>
        <span className="text-sm text-slate-500">{index + 1} / {sorted.length}</span>
      </div>

      <div className="h-1.5 w-full rounded-full bg-slate-200">
        <div
          className="h-1.5 rounded-full bg-indigo-500 transition-all"
          style={{ width: `${(index / sorted.length) * 100}%` }}
        />
      </div>

      {/* Card */}
      <div
        onClick={() => !flipped && setFlipped(true)}
        className="min-h-56 cursor-pointer select-none rounded-2xl border bg-white p-8 shadow-sm flex flex-col items-center justify-center gap-3"
      >
        <div className="flex items-center gap-2">
          <span className="text-3xl font-bold">{word.word}</span>
          <button
            onClick={(e) => { e.stopPropagation(); speak(); }}
            aria-label={`Nghe phát âm từ ${word.word}`}
            title="Nghe phát âm tiếng Anh chậm, rõ hơn"
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-indigo-600"
          >
            🔊
          </button>
        </div>
        <span className="text-slate-500">{word.phonetic}</span>
        <span className="rounded bg-slate-100 px-2 py-0.5 text-xs">{word.level}</span>

        {!flipped ? (
          <p className="mt-4 text-sm text-slate-400">Nhấn để xem nghĩa</p>
        ) : (
          <div className="mt-4 space-y-2 text-center">
            <p className="text-lg font-medium text-indigo-700">{word.meaning}</p>
            <p className="text-sm italic text-slate-600">"{word.example}"</p>
            <p className="text-sm text-slate-500">{word.exampleTranslation}</p>
          </div>
        )}
      </div>

      {/* Rating buttons — chỉ hiện sau khi lật */}
      {flipped ? (
        <div className="flex gap-3">
          <button
            onClick={() => handleRate(1)}
            className="flex-1 rounded-xl border border-red-200 bg-red-50 py-3 text-sm font-medium text-red-700 hover:bg-red-100"
          >
            Không nhớ
          </button>
          <button
            onClick={() => handleRate(3)}
            className="flex-1 rounded-xl border border-amber-200 bg-amber-50 py-3 text-sm font-medium text-amber-700 hover:bg-amber-100"
          >
            Khó
          </button>
          <button
            onClick={() => handleRate(5)}
            className="flex-1 rounded-xl border border-emerald-200 bg-emerald-50 py-3 text-sm font-medium text-emerald-700 hover:bg-emerald-100"
          >
            Dễ
          </button>
        </div>
      ) : (
        <p className="text-center text-xs text-slate-400">Nhấp vào thẻ để lật</p>
      )}
    </section>
  );
}
