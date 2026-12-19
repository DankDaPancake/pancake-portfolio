import { fullMotionEnabled, initMotion } from '../../coffee/scripts/motion-controller';

export function initCafePreferences() {
  const root = document.documentElement;
  const motion = initMotion();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const syncMotion = () => {
    root.dataset.motion = fullMotionEnabled(reduced.matches) ? 'on' : 'off';
  };
  motion.addEventListener('change', syncMotion);
  reduced.addEventListener('change', syncMotion);
  syncMotion();
}
