const INTRO_SEEN = 'pancake_intro_seen';

export function initIntro() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-onboarding]');
  const replay = document.querySelector<HTMLButtonElement>('[data-intro-replay]');
  const main = document.querySelector('main');
  if (!dialog || typeof dialog.showModal !== 'function' || !replay || !main) return;

  let returnFocus: HTMLElement = main;
  let dismissKey: ' ' | 'Enter' | undefined;

  const dismiss = () => {
    if (!dialog.open) return;
    dismissKey = undefined;
    try {
      sessionStorage.setItem(INTRO_SEEN, 'true');
    } catch {
      // Closing and replay still work if the browser blocks storage.
    }
    dialog.close();
    returnFocus.focus({ preventScroll: true });
  };

  dialog.addEventListener('click', dismiss);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    dismiss();
  });
  window.addEventListener('keydown', event => {
    if (!dialog.open || (event.key !== ' ' && event.key !== 'Enter')) return;
    event.preventDefault();
    if (!event.repeat) dismissKey = event.key;
  });
  window.addEventListener('keyup', event => {
    if (!dialog.open || event.key !== dismissKey) return;
    event.preventDefault();
    dismiss();
  });
  window.addEventListener('pageshow', () => {
    if (dialog.open && !dialog.contains(document.activeElement)) {
      dialog.querySelector<HTMLButtonElement>('[data-intro-continue]')?.focus({ preventScroll: true });
    }
  });
  replay.addEventListener('click', () => {
    returnFocus = replay;
    dialog.showModal();
  });
  replay.hidden = false;

  try {
    if (sessionStorage.getItem(INTRO_SEEN) !== 'true') dialog.showModal();
  } catch {
    // Keep the intro available on demand without forcing it on every page.
  }
}
