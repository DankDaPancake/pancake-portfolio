const INTRO_SEEN = 'pancake_intro_seen';

function dismissalKey(event: KeyboardEvent) {
  if (event.key === ' ' || event.code === 'Space') return 'Space';
  if (event.key === 'Enter') return 'Enter';
}

export function initIntro() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-onboarding]');
  const replay = document.querySelector<HTMLButtonElement>('[data-intro-replay]');
  const enter = dialog?.querySelector<HTMLButtonElement>('[data-intro-continue]');
  const main = document.querySelector('main');
  if (!dialog || typeof dialog.showModal !== 'function' || !replay || !main) return;

  let returnFocus: HTMLElement = main;
  let dismissKey: ReturnType<typeof dismissalKey>;

  const show = () => {
    dialog.showModal();
    enter?.focus({ preventScroll: true });
  };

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
    const key = dismissalKey(event);
    if (!dialog.open || !key || event.isComposing) return;
    event.preventDefault();
    if (!event.repeat) dismissKey = key;
  });
  window.addEventListener('keyup', event => {
    const key = dismissalKey(event);
    if (!dialog.open || !key || key !== dismissKey) return;
    event.preventDefault();
    dismiss();
  });
  window.addEventListener('pageshow', () => {
    if (dialog.open && !dialog.contains(document.activeElement)) {
      enter?.focus({ preventScroll: true });
    }
  });
  replay.addEventListener('click', () => {
    returnFocus = replay;
    show();
  });
  replay.hidden = false;

  try {
    if (sessionStorage.getItem(INTRO_SEEN) !== 'true') show();
  } catch {
    // Keep the intro available on demand without forcing it on every page.
  }
}
