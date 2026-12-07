import { translate } from '@/i18n';

// Successes leave on their own, errors wait until closed
const OK_TOAST_MS = 2200;
const EXIT_MS = 160;

const toastContainer: { element: HTMLDivElement | undefined } = {
  element: undefined,
};

function getToastContainer(): HTMLDivElement {
  if (!toastContainer.element) {
    toastContainer.element = document.createElement('div');
    toastContainer.element.id = 'toast-container';
    // Screen readers announce each toast as it lands
    toastContainer.element.setAttribute('role', 'status');
    document.body.append(toastContainer.element);
  }
  return toastContainer.element;
}

function dismiss(toast: HTMLDivElement): void {
  toast.classList.add('toast--out');
  setTimeout(() => toast.remove(), EXIT_MS);
}

export function showToast(isOk: boolean, message: string): void {
  const toast = document.createElement('div');
  toast.className = 'toast ' + (isOk ? 'toast--ok' : 'toast--error');
  toast.textContent = message;

  if (isOk) {
    setTimeout(() => dismiss(toast), OK_TOAST_MS);
  } else {
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'toast__close';
    close.textContent = '×';
    close.setAttribute('aria-label', translate('toastDismiss'));
    close.addEventListener('click', () => dismiss(toast));
    toast.append(close);
  }

  getToastContainer().append(toast);
}
