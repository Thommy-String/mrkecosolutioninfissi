'use client';

import { useEffect, useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollToTop({ behavior = 'auto' }) {
  const pathname = usePathname();

  // Ensure browser does not try to restore previous scroll automatically
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: behavior === 'smooth' ? 'smooth' : 'auto',
    });
  }, [pathname, behavior]);

  return null;
}
