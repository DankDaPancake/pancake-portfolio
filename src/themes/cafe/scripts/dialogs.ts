export function initCafeDialogs() {
  const openers = new WeakMap<HTMLDialogElement, HTMLElement>();

  document.querySelectorAll<HTMLDialogElement>('dialog[data-cafe-dialog]').forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target === dialog || (event.target instanceof Element && event.target.closest('[data-cafe-dialog-close]'))) {
        dialog.close();
      }
    });
    dialog.addEventListener('close', () => {
      openers.get(dialog)?.focus({ preventScroll: true });
      openers.delete(dialog);
    });
  });

  document.querySelectorAll<HTMLElement>('[data-cafe-dialog-open]').forEach(opener => {
    const dialog = document.getElementById(opener.dataset.cafeDialogOpen ?? '');
    if (!(dialog instanceof HTMLDialogElement)) return;
    opener.addEventListener('click', () => {
      if (dialog.open) return;
      openers.set(dialog, opener);
      dialog.showModal();
    });
  });
}
