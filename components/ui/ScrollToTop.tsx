'use client';

import { useEffect, useState } from 'react';
import { Icon } from './icon';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        type="button"
        onClick={handleScrollTop}
        className="cursor-pointer flex items-center justify-center h-12 w-12 rounded-full bg-(--button-bg) p-2 text-(--button-text) shadow-xl shadow-slate-950/20 hover:bg-(--button-hover)"
        aria-label="Scroll to top"
        title="Scroll to top"
      >
        <Icon name="arrow_upward" size={20} />
      </button>
    </div>
  );
}
