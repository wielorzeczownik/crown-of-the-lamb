import * as api from '@/api';
import { translate } from '@/i18n';
import { showToast } from '@/toast';

const GITHUB_REPO = 'wielorzeczownik/crown-of-the-lamb';
const GITHUB_API = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;

// First byte of a valid firmware image
const ESP_IMAGE_MAGIC = 0xe9;

const otaState = { isInitialized: false };

// The firmware refuses images not signed with the release key
const HTTP_FORBIDDEN = 403;

// Waiting for the device after a flash
const DEVICE_BACK_ATTEMPTS = 15;
const DEVICE_BACK_INTERVAL_MS = 2000;

function parseSemver(version: string): [number, number, number] {
  const parts = version.replace(/^v/, '').split('.').map(Number);
  return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0];
}

function isNewerVersion(versionA: string, versionB: string): boolean {
  const [aMaj, aMin, aPat] = parseSemver(versionA);
  const [bMaj, bMin, bPat] = parseSemver(versionB);
  if (aMaj !== bMaj) return aMaj > bMaj;
  return aMin === bMin ? aPat > bPat : aMin > bMin;
}

async function checkGithub(): Promise<void> {
  const statusElement = document.getElementById('ota-github-status')!;
  const downloadWrap = document.getElementById(
    'ota-download-wrap'
  ) as HTMLDivElement;
  const downloadLink = document.getElementById(
    'ota-download-link'
  ) as HTMLAnchorElement;
  const currentElement = document.getElementById('ota-current-version')!;

  statusElement.textContent = translate('otaCheckingGithub');

  let currentVersion = '';
  try {
    currentVersion = await api.getVersion();
    currentElement.textContent = `v${currentVersion}`;
  } catch {
    currentElement.textContent = '?';
  }

  try {
    const response = await fetch(GITHUB_API, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const release = (await response.json()) as {
      tag_name: string;
      assets: { name: string; browser_download_url: string }[];
    };

    const latestTag = release.tag_name;
    const binAsset = release.assets.find(
      (asset) => asset.name === 'crown-of-the-lamb-ota.bin'
    );

    if (currentVersion && isNewerVersion(latestTag, currentVersion)) {
      statusElement.textContent = `${translate('otaUpdateAvailable')}: ${latestTag}`;
      statusElement.classList.add('card__value--highlight');
      if (binAsset) {
        downloadLink.href = binAsset.browser_download_url;
        downloadLink.textContent = `${translate('otaDownloadLink')} (${binAsset.name})`;
        downloadWrap.hidden = false;
      }
    } else {
      statusElement.textContent = translate('otaUpToDate');
      statusElement.classList.remove('card__value--highlight');
      downloadWrap.hidden = true;
    }
  } catch {
    statusElement.textContent = translate('otaNoGithub');
    statusElement.classList.remove('card__value--highlight');
  }
}

export function initOta(): void {
  if (otaState.isInitialized) return;
  otaState.isInitialized = true;

  const fileInput = document.getElementById('ota-file') as HTMLInputElement;
  const uploadButton = document.getElementById(
    'ota-upload'
  ) as HTMLButtonElement;
  const dropZone = document.getElementById(
    'file-drop-zone'
  ) as HTMLLabelElement;
  const fileName = document.getElementById('ota-file-name') as HTMLSpanElement;

  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    uploadButton.disabled = !file;
    dropZone.classList.toggle('has-file', !!file);
    fileName.textContent = file?.name ?? '';
  });

  uploadButton.addEventListener('click', () => {
    const file = fileInput.files?.[0];
    if (file) void uploadIfFirmware(file);
  });

  void checkGithub();
}

async function uploadIfFirmware(file: File): Promise<void> {
  const [magic] = new Uint8Array(await file.slice(0, 1).arrayBuffer());
  if (magic !== ESP_IMAGE_MAGIC) {
    showToast(false, translate('otaBadMagic'));
    return;
  }
  await runFirmwareUpload(file);
}

async function runFirmwareUpload(file: File): Promise<void> {
  const uploadButton = document.getElementById(
    'ota-upload'
  ) as HTMLButtonElement;
  const progressWrap = document.getElementById(
    'ota-progress-wrap'
  ) as HTMLElement;
  const progressBar = document.getElementById(
    'ota-progress'
  ) as HTMLProgressElement;

  uploadButton.disabled = true;
  progressWrap.hidden = false;
  progressBar.value = 0;

  const result = await flash(file, progressBar);
  showToast(result === 'otaSuccess', translate(result));

  // Back to the idle state either way
  progressWrap.hidden = true;
  const fileInput = document.getElementById('ota-file') as HTMLInputElement;
  fileInput.value = '';
  fileInput.dispatchEvent(new Event('change'));
}

// The translation key of the outcome
async function flash(
  file: File,
  progressBar: HTMLProgressElement
): Promise<'otaSuccess' | 'otaError' | 'otaUnsigned'> {
  try {
    const status = await api.uploadFirmware(
      file,
      (percent) => (progressBar.value = percent)
    );
    if (status === HTTP_FORBIDDEN) return 'otaUnsigned';
    return status >= 200 && status < 300 ? 'otaSuccess' : 'otaError';
  } catch {
    // The whole image went out but the reply got lost in the restart
    const isBack = progressBar.value === 100 && (await isDeviceBack());
    return isBack ? 'otaSuccess' : 'otaError';
  }
}

// Polls the firmware until it answers again after the post-flash restart
async function isDeviceBack(): Promise<boolean> {
  for (let attempt = 0; attempt < DEVICE_BACK_ATTEMPTS; attempt++) {
    try {
      const response = await fetch('/api/version', {
        signal: AbortSignal.timeout(DEVICE_BACK_INTERVAL_MS),
      });
      if (response.ok) return true;
    } catch {
      // Still restarting
    }
    await new Promise((resolve) =>
      setTimeout(resolve, DEVICE_BACK_INTERVAL_MS)
    );
  }
  return false;
}
