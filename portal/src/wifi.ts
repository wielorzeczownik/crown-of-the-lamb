import * as api from '@/api';
import { translate } from '@/i18n';
import { showToast } from '@/toast';

// The firmware keeps 32 bytes, and Polish letters take two each
const SSID_MAX_BYTES = 32;

export async function saveWifi(ssidInput: HTMLInputElement): Promise<void> {
  const ssid = ssidInput.value.trim();
  if (!ssid) {
    showToast(false, translate('toastEmptySsid'));
    return;
  }
  if (new TextEncoder().encode(ssid).length > SSID_MAX_BYTES) {
    showToast(false, translate('toastSsidTooLong'));
    return;
  }

  showToast(true, translate('toastSaving'));
  try {
    const response = await api.saveWifi(ssid);
    if (!response.ok) {
      showToast(false, `${translate('toastError')} (HTTP ${response.status})`);
      return;
    }
    showToast(true, translate('toastRestarting'));
  } catch {
    showToast(false, translate('toastNoConnection'));
  }
}
