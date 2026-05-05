'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SiteNav } from './SiteNav';
import { Button } from '../ui/button';
import { Icon } from '../ui/icon';

export function SiteHeader() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const storedTheme = globalThis.sessionStorage?.getItem('theme');
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(storedTheme === 'dark' ? 'dark' : 'light');
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      const html = document.documentElement;
      html.classList.toggle('dark', theme === 'dark');
      globalThis.sessionStorage?.setItem('theme', theme);
    }
  }, [theme, mounted]);

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'rgba(var(--surface-rgb), 0.95)',
      }}
    >
      <div className="mx-auto flex w-full max-w-7xl justify-between items-center px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex p-2 rounded-2xl bg-(--button-bg) font-semibold text-(--button-text)">
            ML
          </div>
          <div>
            <p className="text-lg font-semibold text-(--text)">MarketLink</p>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <SiteNav />
          <Button
            className="w-10 h-10 rounded-full"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {mounted && <Icon name={theme === 'dark' ? 'light_mode' : 'dark_mode'} />}
          </Button>
        </div>
      </div>
    </header>
  );
}
