import type { ReactNode } from 'react';
import Link from 'next/link';
import { NavLinks } from '../components/nav-links';
import { Providers } from '../components/providers';
import './globals.css';

export const metadata = {
  title: 'English App',
  description: 'Học tiếng Anh: từ vựng, flashcards, quiz',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { const saved = localStorage.getItem('english-app-theme'); const dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches; document.documentElement.classList.toggle('dark', dark); } catch {}`,
          }}
        />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <Providers>
          <a href="#main-content" className="sr-only z-50 rounded-md bg-white px-4 py-2 text-slate-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline focus:outline-2 focus:outline-indigo-600">
            Bỏ qua đến nội dung
          </a>
          <header className="relative border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <nav className="relative mx-auto flex max-w-5xl items-center gap-3 px-4 py-3 sm:gap-6 sm:py-4" aria-label="Điều hướng chính">
              <Link href="/" className="mr-auto rounded-sm text-lg font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                English App
              </Link>
              <NavLinks />
            </nav>
          </header>
          <main id="main-content" className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
