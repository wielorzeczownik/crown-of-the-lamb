import * as api from '@/api';
import { translate } from '@/i18n';
import { config } from '@/state';
import { clearPending, storePending } from '@/sync';
import { showToast } from '@/toast';

// Waits for the slider to settle before saving
const SAVE_DEBOUNCE_MS = 120;

const saveState: { timer: ReturnType<typeof setTimeout> | undefined } = {
  timer: undefined,
};

async function saveEyeConfig(): Promise<void> {
  const body = api.encodeConfig(config);
  storePending(body);

  try {
    const response = await api.saveConfig(body);
    if (response.ok) {
      clearPending();
      showToast(true, translate('toastSaved'));
    } else {
      showToast(false, `${translate('toastError')} (HTTP ${response.status})`);
    }
  } catch {
    showToast(false, translate('toastQueued'));
  }
}

export function scheduleEyeSave(): void {
  clearTimeout(saveState.timer);
  saveState.timer = setTimeout(() => {
    void saveEyeConfig();
  }, SAVE_DEBOUNCE_MS);
}
