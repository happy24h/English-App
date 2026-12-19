import type { ProgressStatus } from './sm2';

export const STATUS_LABELS: Record<ProgressStatus, string> = {
  NEW: 'Mới',
  LEARNING: 'Đang học',
  REVIEW: 'Ôn lại',
  MASTERED: 'Thành thạo',
};

export const STATUS_CLASSES: Record<ProgressStatus, string> = {
  NEW: 'bg-slate-200 text-slate-700',
  LEARNING: 'bg-amber-100 text-amber-800',
  REVIEW: 'bg-sky-100 text-sky-800',
  MASTERED: 'bg-emerald-100 text-emerald-800',
};
