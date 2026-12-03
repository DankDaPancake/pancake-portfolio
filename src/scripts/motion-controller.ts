export const MOTION_STORAGE_KEY = 'pancake_force_motion';

export function initMotion() {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new EventTarget();
  const toggle = document.querySelector<HTMLButtonElement>('[data-motion-toggle]');

  if (toggle) {
    const fullMotion = () => {
      const choice = root.dataset.forceMotion;
      return choice === undefined ? !reduced.matches : choice === 'true';
    };
    const updateButton = () => toggle.setAttribute('aria-pressed', String(fullMotion()));

    toggle.addEventListener('click', () => {
      const choice = String(!fullMotion());
      root.dataset.forceMotion = choice;
      try {
        localStorage.setItem(MOTION_STORAGE_KEY, choice);
      } catch {
        // The current page can still honor the choice when storage is blocked.
      }
      updateButton();
      events.dispatchEvent(new Event('change'));
    });
    reduced.addEventListener('change', updateButton);
    updateButton();
    toggle.hidden = false;
  }

  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(element => {
      if (element.getBoundingClientRect().top < window.innerHeight) element.classList.add('is-visible');
      else reveal.observe(element);
    });
    root.classList.add('motion-ready');
  }

  return events;
}
