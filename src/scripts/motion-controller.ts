export const MOTION_STORAGE_KEY = 'pancake_force_motion';

export function fullMotionEnabled(systemReduced: boolean) {
  const choice = document.documentElement.dataset.forceMotion;
  return choice === undefined ? !systemReduced : choice === 'true';
}

export function initMotion() {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new EventTarget();
  const toggle = document.querySelector<HTMLButtonElement>('[data-motion-toggle]');

  if (toggle) {
    const fullMotion = () => fullMotionEnabled(reduced.matches);
    const updateButton = () => toggle.setAttribute('aria-pressed', String(fullMotion()));

    function setChoice(choice?: 'true' | 'false') {
      if (root.dataset.forceMotion === choice) return;
      if (choice === undefined) delete root.dataset.forceMotion;
      else root.dataset.forceMotion = choice;
      updateButton();
      events.dispatchEvent(new Event('change'));
    }

    function syncChoice() {
      try {
        const saved = localStorage.getItem(MOTION_STORAGE_KEY);
        setChoice(saved === 'true' || saved === 'false' ? saved : undefined);
      } catch {
        // Keep the current page's choice when storage is blocked.
      }
    }

    toggle.addEventListener('click', () => {
      const choice = fullMotion() ? 'false' : 'true';
      setChoice(choice);
      try {
        localStorage.setItem(MOTION_STORAGE_KEY, choice);
      } catch {
        // The current page can still honor the choice when storage is blocked.
      }
    });
    window.addEventListener('pageshow', event => {
      if (event.persisted) syncChoice();
    });
    window.addEventListener('storage', event => {
      if (event.key === MOTION_STORAGE_KEY || event.key === null) syncChoice();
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
