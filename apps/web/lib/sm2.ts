// Thuật toán SM-2 cho ôn tập ngắt quãng. Hàm thuần, không phụ thuộc React/DOM.

export type Quality = 0 | 1 | 2 | 3 | 4 | 5;

export type ProgressStatus = 'NEW' | 'LEARNING' | 'REVIEW' | 'MASTERED';

export interface SchedulingState {
  ease: number;
  intervalDays: number;
  repetitions: number;
}

export const INITIAL_SCHEDULING: SchedulingState = {
  ease: 2.5,
  intervalDays: 0,
  repetitions: 0,
};

const MINUTE_MS = 60_000;
const DAY_MS = 24 * 60 * MINUTE_MS;

export interface ReviewResult {
  scheduling: SchedulingState;
  dueAt: Date;
}

/**
 * Tính lịch ôn tiếp theo. quality: 0-5 (theo SM-2).
 * Trả lời sai (quality < 3) -> ôn lại sau 10 phút, reset số lần đúng liên tiếp.
 */
export function sm2Review(
  state: SchedulingState,
  quality: Quality,
  now: Date = new Date(),
): ReviewResult {
  if (quality < 3) {
    return {
      scheduling: { ease: state.ease, intervalDays: 0, repetitions: 0 },
      dueAt: new Date(now.getTime() + 10 * MINUTE_MS),
    };
  }

  const ease = Math.max(
    1.3,
    state.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)),
  );
  const repetitions = state.repetitions + 1;
  const intervalDays =
    repetitions === 1 ? 1 : repetitions === 2 ? 6 : Math.round(state.intervalDays * ease);

  return {
    scheduling: { ease, intervalDays, repetitions },
    dueAt: new Date(now.getTime() + intervalDays * DAY_MS),
  };
}

/** Suy ra trạng thái hiển thị từ lịch ôn. Từ chưa có bản ghi là NEW. */
export function deriveStatus(state?: SchedulingState): ProgressStatus {
  if (!state) return 'NEW';
  if (state.intervalDays >= 21) return 'MASTERED';
  if (state.repetitions >= 2) return 'REVIEW';
  return 'LEARNING';
}
