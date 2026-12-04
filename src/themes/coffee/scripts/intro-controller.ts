export const INTRO_SEEN = 'pancake_intro_seen';

function dismissalKey(event: KeyboardEvent) {
  if (event.key === ' ' || event.code === 'Space') return 'Space';
  if (event.key === 'Enter') return 'Enter';
  if (event.key === 'Escape') return 'Escape';
}

export function initIntro() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-onboarding]');
  const replay = document.querySelector<HTMLButtonElement>('[data-intro-replay]');
  const enter = dialog?.querySelector<HTMLButtonElement>('[data-intro-continue]');
  const main = document.querySelector('main');
  if (!dialog || typeof dialog.showModal !== 'function' || !replay || !main) return;

  let returnFocus: HTMLElement = main;
  const consumedKeys = new Set<NonNullable<ReturnType<typeof dismissalKey>>>();

  const show = () => {
    dialog.showModal();
    enter?.focus({ preventScroll: true });
  };

  const dismiss = () => {
    if (!dialog.open) return;
    try {
      sessionStorage.setItem(INTRO_SEEN, 'true');
    } catch {
      // Closing and replay still work if the browser blocks storage.
    }
    dialog.close();
    delete document.documentElement.dataset.introPending;
    returnFocus.focus({ preventScroll: true });
  };

  dialog.addEventListener('click', dismiss);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    dismiss();
  });
  const onIntroKeydown = (event: KeyboardEvent) => {
    const key = dismissalKey(event);
    if (!key || event.isComposing) return;
    if (!dialog.open && !consumedKeys.has(key)) return;
    event.preventDefault();
    if (event.repeat || consumedKeys.has(key)) return;
    consumedKeys.add(key);
    dismiss();
  };
  window.addEventListener('keydown', onIntroKeydown);
  window.addEventListener('keyup', event => {
    const key = dismissalKey(event);
    if (key && consumedKeys.delete(key)) event.preventDefault();
  });
  window.addEventListener('blur', () => consumedKeys.clear());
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

  if (document.documentElement.hasAttribute('data-intro-pending')) show();
}
