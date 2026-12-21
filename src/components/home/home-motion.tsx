'use client';

import type { ComponentProps } from 'react';
import styles from './home-motion.module.css';

function observeReveals(root: HTMLDivElement | null) {
  if (!root || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.replace(styles.pending, styles.revealed);
        observer.unobserve(target);
      }
    },
    { rootMargin: '0px 0px -48px' },
  );

  for (const element of root.querySelectorAll('[data-reveal]')) {
    element.classList.add(styles.pending);
    observer.observe(element);
  }

  return () => observer.disconnect();
}

export function HomeMotion(props: ComponentProps<'div'>) {
  return <div {...props} ref={observeReveals} />;
}
