import { fullMotionEnabled, initMotion } from '../../coffee/scripts/motion-controller';

export const CAFE_THEME_KEY = 'pancake_cafe_theme';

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

  const toggle = document.querySelector<HTMLButtonElement>('[data-light-toggle]');
  if (!toggle) return;
  const browserColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const darkColor = browserColor?.content;

  function applyTheme(light: boolean) {
    root.dataset.theme = light ? 'light' : 'dark';
    if (browserColor && darkColor) browserColor.content = light ? '#F4EDE2' : darkColor;
  }

  function restoreTheme() {
    try {
      applyTheme(localStorage.getItem(CAFE_THEME_KEY) === 'light');
    } catch {
      // Keep the current tab's choice when storage is blocked.
    }
  }

  toggle.addEventListener('click', () => {
    const light = root.dataset.theme !== 'light';
    applyTheme(light);
    try {
      localStorage.setItem(CAFE_THEME_KEY, light ? 'light' : 'dark');
    } catch {
      // The switch also works without persistent storage.
    }
  });
  window.addEventListener('storage', event => {
    if (event.key === CAFE_THEME_KEY || event.key === null) restoreTheme();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) restoreTheme();
  });
  applyTheme(root.dataset.theme === 'light');
  toggle.hidden = false;
}
