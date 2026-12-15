'use client';

import Link from 'next/link';
import { useLayoutEffect, type ComponentProps } from 'react';

// Scoped to this document. History traversal keeps the browser's per-entry scroll.
let homeScrollY = 0;
let returningHome = false;

export function HomeScrollRestoration() {
  useLayoutEffect(() => {
    // Restore before the browser captures the incoming view transition.
    if (returningHome) {
      returningHome = false;
      window.scrollTo({ top: homeScrollY, behavior: 'instant' });
    }

    return () => {
      homeScrollY = window.scrollY;
    };
  }, []);

  return null;
}

export function HomeLink(props: Omit<ComponentProps<'a'>, 'href'>) {
  return (
    <Link
      {...props}
      href="/"
      scroll={false}
      onNavigate={() => {
        returningHome = true;
      }}
    />
  );
}
