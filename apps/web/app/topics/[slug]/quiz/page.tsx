'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { getVocabularies } from '../../../../lib/data/repository';
import type { Quality } from '../../../../lib/sm2';
import { useProgressStore } from '../../../../lib/store/progress-store';
import { shuffle } from '../../../../lib/utils';

interface Question {
  wordId: string;
  word: string;
  phonetic: string;
  correctMeaning: string;
  options: string[];
}

export default function QuizPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: words, isLoading } = useQuery({
    queryKey: ['vocabularies', { topicSlug: slug }],
    queryFn: () => getVocabularies({ topicSlug: slug }),
  });
  const review = useProgressStore((s) => s.review);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = useMemo<Question[]>(() => {
    if (!words || words.length < 2) return [];
    return shuffle(words).map((w) => {
      const others = shuffle(words.filter((v) => v.id !== w.id)).slice(0, 3);
      return {
        wordId: w.id,
        word: w.word,
        phonetic: w.phonetic,
        correctMeaning: w.meaning,
        options: shuffle([w.meaning, ...others.map((v) => v.meaning)]),
      };
    });
  }, [words]);

  if (isLoading) return <p className="text-slate-500">Đang tải...</p>;
  if (!words || words.length < 2)
    return <p className="text-slate-600">Cần ít nhất 2 từ để bắt đầu quiz.</p>;
  if (questions.length === 0) return null;

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <section className="flex flex-col items-center gap-6 py-12">
        <p className="text-5xl">{pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '📚'}</p>
        <h2 className="text-xl font-bold">Kết quả</h2>
        <p className="text-2xl font-semibold">
          {score}/{questions.length}
          <span className="ml-2 text-base font-normal text-slate-500">({pct}%)</span>
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => { setIndex(0); setSelected(null); setScore(0); setFinished(false); }}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Làm lại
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

  const q = questions[index];
  const isCorrect = selected === q.correctMeaning;

  function handleSelect(option: string) {
    if (selected !== null) return;
    setSelected(option);
    const correct = option === q.correctMeaning;
    if (correct) setScore((s) => s + 1);
    const quality: Quality = correct ? 4 : 1;
    review(q.wordId, quality);
  }

  function handleNext() {
    if (index + 1 >= questions.length) {
      setFinished(true);
    } else {
      setIndex(index + 1);
      setSelected(null);
    }
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <Link href={`/topics/${slug}`} className="text-sm text-slate-600 hover:text-slate-900">
          ← Quay lại
        </Link>
        <span className="text-sm text-slate-500">{index + 1} / {questions.length}</span>
      </div>

      <div className="h-1.5 w-full rounded-full bg-slate-200">
        <div
          className="h-1.5 rounded-full bg-indigo-500 transition-all"
          style={{ width: `${(index / questions.length) * 100}%` }}
        />
      </div>

      {/* Question card */}
      <div className="rounded-2xl border bg-white p-8 text-center space-y-2 shadow-sm">
        <p className="text-sm text-slate-500">Nghĩa của từ này là gì?</p>
        <p className="text-3xl font-bold">{q.word}</p>
        <p className="text-slate-500">{q.phonetic}</p>
      </div>

      {/* Options */}
      <ul className="grid gap-3">
        {q.options.map((opt) => {
          let cls =
            'w-full rounded-xl border bg-white px-5 py-3 text-left text-sm font-medium transition hover:border-indigo-400';
          if (selected !== null) {
            if (opt === q.correctMeaning)
              cls = 'w-full rounded-xl border border-emerald-400 bg-emerald-50 px-5 py-3 text-left text-sm font-medium text-emerald-800';
            else if (opt === selected)
              cls = 'w-full rounded-xl border border-red-300 bg-red-50 px-5 py-3 text-left text-sm font-medium text-red-700';
          }
          return (
            <li key={opt}>
              <button onClick={() => handleSelect(opt)} className={cls}>
                {opt}
              </button>
            </li>
          );
        })}
      </ul>

      {selected !== null && (
        <div className="flex flex-col items-center gap-3">
          <p className={`text-sm font-medium ${isCorrect ? 'text-emerald-700' : 'text-red-700'}`}>
            {isCorrect ? '✓ Chính xác!' : `✗ Đáp án đúng: ${q.correctMeaning}`}
          </p>
          <button
            onClick={handleNext}
            className="rounded-lg bg-indigo-600 px-6 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            {index + 1 >= questions.length ? 'Xem kết quả' : 'Tiếp theo →'}
          </button>
        </div>
      )}
    </section>
  );
}
