'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Button } from '../components/ui/button';

export default function NotFoundSection() {
  useEffect(() => {
    const storedTheme = globalThis.sessionStorage.getItem('theme');
    const theme = storedTheme === 'dark' ? 'dark' : 'light';
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, []);

  return (
    <section className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-(--muted)">
          404 Error Page not found
        </p>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-(--text) sm:text-5xl">
          Sorry, we can&apos;t find that page.
        </h1>
        <p className="mt-4 text-base leading-7 text-(--muted-2)">
          The link may be broken, or the page may have been moved. Let&apos;s get you back home.
        </p>
        <div className="mt-10 flex justify-center">
          <Button className="bg-(--button-bg) text-(--button-text)">
            <Link href="/">Return to home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
