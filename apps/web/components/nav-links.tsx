'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useProgressStore } from '../lib/store/progress-store';

const NAV_ITEMS = [
  { href: '/', label: 'Chủ đề' },
  { href: '/progress', label: 'Tiến độ' },
];

function getCurrentStreak(reviewedDays: string[]) {
  const days = new Set(reviewedDays);
  const today = new Date();
  const dateKey = (date: Date) =>
    [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');

  // A streak remains active through today if the last review was yesterday.
  if (!days.has(dateKey(today))) today.setDate(today.getDate() - 1);
  let streak = 0;
  while (days.has(dateKey(today))) {
    streak += 1;
    today.setDate(today.getDate() - 1);
  }
  return streak;
}

export function NavLinks() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const reviewedDays = useProgressStore((state) => state.reviewedDays);
  const streak = getCurrentStreak(reviewedDays);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', nextIsDark);
    window.localStorage.setItem('english-app-theme', nextIsDark ? 'dark' : 'light');
    setIsDark(nextIsDark);
  };

  const links = (mobile = false) => NAV_ITEMS.map((item) => {
    const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? 'page' : undefined}
        onClick={() => mobile && setMenuOpen(false)}
        className={`rounded-md px-3 py-2 text-sm transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:hover:bg-slate-800 dark:hover:text-white ${active ? 'font-semibold text-slate-950 dark:text-white' : 'font-medium text-slate-600 dark:text-slate-300'}`}
      >
        {item.label}
        {item.href === '/progress' && streak > 0 && (
          <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-orange-50 px-2 py-0.5 text-xs font-semibold text-orange-700 dark:bg-orange-950 dark:text-orange-300" aria-label={`${streak} ngày streak`}>
            <span aria-hidden="true">🔥</span>{streak}
          </span>
        )}
      </Link>
    );
  });

  return (
    <div className="ml-auto flex items-center gap-2">
      <div className="hidden items-center gap-2 sm:flex">{links()}</div>
      <button
        type="button"
        onClick={toggleTheme}
        className="flex size-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:text-slate-200 dark:hover:bg-slate-800"
        aria-label={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
        title={isDark ? 'Giao diện tối' : 'Giao diện sáng'}
      >
        <span aria-hidden="true" className="text-lg">{isDark ? '☀️' : '🌙'}</span>
      </button>
      <button
        type="button"
        className="flex size-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:hidden dark:text-slate-200 dark:hover:bg-slate-800"
        aria-label={menuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span aria-hidden="true" className="text-xl leading-none">{menuOpen ? '×' : '☰'}</span>
      </button>
      {menuOpen && (
        <div id="mobile-navigation" className="absolute inset-x-0 top-full z-20 border-b border-slate-200 bg-white px-4 py-3 shadow-md sm:hidden dark:border-slate-700 dark:bg-slate-900">
          <nav aria-label="Điều hướng di động" className="mx-auto flex max-w-5xl flex-col gap-1">
            {links(true)}
          </nav>
        </div>
      )}
    </div>
  );
}
