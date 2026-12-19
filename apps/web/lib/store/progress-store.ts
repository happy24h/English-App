'use client';

// Tiến độ học của người dùng, lưu localStorage (chế độ offline).
// Khi có auth + API, đồng bộ bản ghi này lên bảng user_progress.
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { deriveStatus, INITIAL_SCHEDULING, sm2Review, type ProgressStatus, type Quality, type SchedulingState } from '../sm2';

export interface ProgressRecord {
  scheduling: SchedulingState;
  dueAt: string; // ISO
  correctCount: number;
  incorrectCount: number;
  lastReviewedAt: string; // ISO
}

interface ProgressState {
  records: Record<string, ProgressRecord>;
  reviewedDays: string[];
  review: (vocabularyId: string, quality: Quality) => void;
  reset: () => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      records: {},
      reviewedDays: [],
      review: (vocabularyId, quality) => {
        const current = get().records[vocabularyId];
        const now = new Date();
        const reviewedDay = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
        const { scheduling, dueAt } = sm2Review(current?.scheduling ?? INITIAL_SCHEDULING, quality, now);
        const correct = quality >= 3;
        set((state) => ({
          reviewedDays: state.reviewedDays.includes(reviewedDay)
            ? state.reviewedDays
            : [...state.reviewedDays, reviewedDay],
          records: {
            ...state.records,
            [vocabularyId]: {
              scheduling,
              dueAt: dueAt.toISOString(),
              correctCount: (current?.correctCount ?? 0) + (correct ? 1 : 0),
              incorrectCount: (current?.incorrectCount ?? 0) + (correct ? 0 : 1),
              lastReviewedAt: now.toISOString(),
            },
          },
        }));
      },
      reset: () => set({ records: {}, reviewedDays: [] }),
    }),
    {
      name: 'english-app-progress',
      storage: createJSONStorage(() => localStorage),
      // Không tự hydrate lúc import để tránh lệch HTML giữa server và client.
      // Provider gọi rehydrate() sau khi mount.
      skipHydration: true,
    },
  ),
);

export function getStatus(record?: ProgressRecord): ProgressStatus {
  return deriveStatus(record?.scheduling);
}

export function isDue(record: ProgressRecord | undefined, now = Date.now()): boolean {
  if (!record) return true; // từ mới luôn sẵn sàng học
  return new Date(record.dueAt).getTime() <= now;
}
