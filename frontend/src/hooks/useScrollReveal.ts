import { useLayoutEffect } from 'react';

const STAGGER_MS = 90;
const MAX_STAGGER_STEPS = 6;

/**
 * Animates elements marked with `data-reveal` as they scroll into view.
 *
 * - `data-reveal` (empty) slides up; `left`, `right`, `zoom` and `fade` pick another
 *   entrance (see index.css, "Motion").
 * - Elements that enter the viewport together get a small stagger, so a row of cards
 *   appears one after another without any per-item index props.
 * - New elements added later (filtered cards, modal content) are picked up automatically.
 * - Nothing is hidden when IntersectionObserver is missing or the visitor prefers
 *   reduced motion: the CSS only hides elements under `html.reveal-on` inside a
 *   `prefers-reduced-motion: no-preference` query.
 */
export function useScrollReveal() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const root = document.documentElement;
    root.classList.add('reveal-on');

    const io = new IntersectionObserver(
      (entries) => {
        let step = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.style.setProperty('--rd', `${Math.min(step, MAX_STAGGER_STEPS) * STAGGER_MS}ms`);
          el.setAttribute('data-shown', '');
          io.unobserve(el);
          step += 1;
        }
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' }
    );

    const watch = (scope: ParentNode) => {
      if (scope instanceof Element && scope.matches('[data-reveal]:not([data-shown])')) {
        io.observe(scope);
      }
      scope.querySelectorAll('[data-reveal]:not([data-shown])').forEach((el) => io.observe(el));
    };

    watch(document);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node instanceof Element) watch(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove('reveal-on');
    };
  }, []);
}
