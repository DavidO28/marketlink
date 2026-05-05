'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '../ui/button';
import { Icon } from '../ui/icon';

const navItems = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Platform', href: '/#platform' },
  { label: 'Pricing', href: '/#pricing' },
];

export function SiteNav() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const router = useRouter();

  const handleSignIn = () => {
    router.replace('/signin');
  };

  return (
    <div className="flex items-center gap-3">
      <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-(--muted)">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="transition-colors hover:text-(--text)">
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <Button onClick={handleSignIn}>Sign in</Button>
      </div>

      <div className="relative lg:hidden">
        <Button
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation menu"
          className="w-10 h-10 rounded-full"
        >
          <Icon name="menu"></Icon>
        </Button>

        {isMenuOpen ? (
          <div className="absolute right-0 top-full z-20 mt-3 w-50 rounded-3xl border border-(--border) bg-(--surface) p-4 shadow-lg shadow-slate-900/5">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-2xl px-3 py-2 text-sm font-medium text-(--muted) transition-colors hover:bg-(--surface-2) hover:text-(--text)"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
