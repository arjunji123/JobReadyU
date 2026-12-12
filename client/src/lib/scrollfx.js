import { useEffect } from 'react';

const clamp = (n) => Math.min(1, Math.max(0, n));
// Things inside a story step that appear one after another once the step is on screen.
const STAGGERED = '.cn, .qa-i, .quiz-opts > button, .d-seq > g';

// How far (0 to 1) an element has travelled up the screen, by the kind of effect it drives.
const PROGRESS = {
  rail: (r, vh) => (vh * 0.62 - r.top) / r.height,
  words: (r, vh) => (vh * 0.88 - r.top) / (r.height + vh * 0.28),
  steps: (r, vh) => (vh * 0.9 - r.top) / (r.height + vh * 0.2),
  rise: (r, vh) => (vh - r.top) / (r.height * 0.95),
  trail: (r, vh) => (vh * 0.62 - r.top) / r.height,
  stand: (r, vh) => (vh - r.top) / (vh * 0.6),
};

/*
 * Scroll effects for a page, driven by data attributes inside `ref`:
 *   data-reveal            fades up when it comes into view
 *   data-progress="kind"   gets --p from 0 to 1 as it scrolls past
 *   data-lit               gets the class "lit" once it passes the reading line
 * The root also gets --page (whole page), and a story gets data-step (the step being read).
 * With reduced motion nothing is hidden and every effect shows its finished state.
 */
export function useScrollFx(ref, deps = []) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const progress = [...root.querySelectorAll('[data-progress]')];
    const lit = [...root.querySelectorAll('[data-lit]')];

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      progress.forEach((el) => el.style.setProperty('--p', 1));
      lit.forEach((el) => el.classList.add('lit'));
      return;
    }
    root.classList.add('fx');

    const timers = [];
    const seen = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        const parts = target.querySelectorAll(STAGGERED);
        parts.forEach((part, i) => part.style.setProperty('--d', `${300 + i * 170}ms`));
        target.classList.add('in');
        // afterwards drop the delays, so quiz answers and Q&A respond instantly
        timers.push(setTimeout(() => target.classList.add('done'), 900 + parts.length * 170));
        seen.unobserve(target);
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    root.querySelectorAll('[data-reveal]').forEach((el) => seen.observe(el));

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const room = document.documentElement.scrollHeight - vh;
      root.style.setProperty('--page', room > 0 ? clamp(window.scrollY / room) : 0);
      progress.forEach((el) => el.style.setProperty('--p', clamp(PROGRESS[el.dataset.progress](el.getBoundingClientRect(), vh))));
      lit.forEach((el) => el.classList.toggle('lit', el.getBoundingClientRect().top < vh * 0.62));
      const story = root.querySelector('.story');
      // the step being read is the last one to reach the upper part of the screen
      const jr = root.querySelector('.jr');
      if (jr) jr.dataset.step = Math.max(1, [...jr.querySelectorAll('.jr-st')].filter((el) => el.getBoundingClientRect().top < vh * 0.55).length);
      if (story) story.dataset.step = Math.max(1, [...story.querySelectorAll('.st')].filter((el) => el.getBoundingClientRect().top < vh * 0.45).length);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    return () => {
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      seen.disconnect();
      timers.forEach(clearTimeout);
    };
  }, deps);
}
