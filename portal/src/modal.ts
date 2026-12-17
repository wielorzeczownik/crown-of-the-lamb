const overlay = document.getElementById('modal-overlay') as HTMLDivElement;
const messageElement = document.getElementById(
  'modal-message'
) as HTMLParagraphElement;
const confirmButton = document.getElementById(
  'modal-confirm'
) as HTMLButtonElement;
const cancelButton = document.getElementById(
  'modal-cancel'
) as HTMLButtonElement;

export function isConfirmed(
  message: string,
  confirmLabel: string
): Promise<boolean> {
  return new Promise((resolve) => {
    const previousFocus = document.activeElement;

    messageElement.textContent = message;
    confirmButton.textContent = confirmLabel;
    overlay.classList.add('active');
    cancelButton.focus();

    function cleanup(wasConfirmed: boolean): void {
      overlay.classList.remove('active');
      confirmButton.removeEventListener('click', onConfirm);
      cancelButton.removeEventListener('click', onCancel);
      overlay.removeEventListener('click', onOverlay);
      document.removeEventListener('keydown', onKey);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
      resolve(wasConfirmed);
    }

    function onConfirm(): void {
      cleanup(true);
    }

    function onCancel(): void {
      cleanup(false);
    }

    function onOverlay(event: Event): void {
      if (event.target === overlay) cleanup(false);
    }

    function onKey(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        cleanup(false);
        return;
      }

      // Tab only ever moves between the two buttons
      if (event.key !== 'Tab') return;
      event.preventDefault();
      const next =
        document.activeElement === cancelButton ? confirmButton : cancelButton;
      next.focus();
    }

    confirmButton.addEventListener('click', onConfirm);
    cancelButton.addEventListener('click', onCancel);
    overlay.addEventListener('click', onOverlay);
    document.addEventListener('keydown', onKey);
  });
}
