import * as api from '@/api';
import { hexToRgb565, rgb565ToHex } from '@/color';
import { scheduleEyeSave } from '@/eye-config';
import type { LocaleCode } from '@/i18n';
import { applyTranslations, getLocale, setLocale, translate } from '@/i18n';
import { isConfirmed } from '@/modal';
import { initOta } from '@/ota';
import { initPreview } from '@/preview';
import { Expression } from '@/renderer';
import { config, DEFAULT_CONFIG } from '@/state';
import { initSync } from '@/sync';
import { showToast } from '@/toast';
import type { EyeConfig } from '@/types';
import { saveWifi } from '@/wifi';

// DOM references

const tabButtons = [
  ...document.querySelectorAll<HTMLButtonElement>('[role="tab"]'),
];
const tabPanels = [...document.querySelectorAll('[role="tabpanel"]')];
const previewCanvas = document.getElementById(
  'eye-preview'
) as HTMLCanvasElement;
const eyeColorInput = document.getElementById('eye-color') as HTMLInputElement;
const wifiSaveButton = document.getElementById(
  'wifi-save'
) as HTMLButtonElement;
const wifiSsidInput = document.getElementById('wifi-ssid') as HTMLInputElement;
const localeSelect = document.getElementById(
  'locale-select'
) as HTMLSelectElement;
const configResetButton = document.getElementById(
  'config-reset'
) as HTMLButtonElement;
const wifiResetButton = document.getElementById(
  'wifi-reset'
) as HTMLButtonElement;
const expressionResetButton = document.getElementById(
  'expression-reset'
) as HTMLButtonElement;
const soundResetButton = document.getElementById(
  'sound-reset'
) as HTMLButtonElement;

type NumericEyeConfigKey = {
  [K in keyof EyeConfig]: EyeConfig[K] extends number ? K : never;
}[keyof EyeConfig];

type SliderDefine = {
  inputId: string;
  displayId: string;
  configKey: NumericEyeConfigKey;
  suffix?: string;
};

type ResolvedSlider = SliderDefine & {
  inputElement: HTMLInputElement;
  displayElement: Element;
};

// Sliders

// Mirror a range input value into its --fill CSS variable
function syncFill(input: HTMLInputElement): void {
  const min = Number(input.min) || 0;
  const max = Number(input.max) || 100;
  const pct = ((Number(input.value) - min) / (max - min)) * 100;
  input.style.setProperty('--fill', `${pct}%`);
}

function setSlider(slider: ResolvedSlider, value: number): void {
  config[slider.configKey] = value;
  slider.inputElement.value = String(value);
  slider.displayElement.textContent = String(value) + (slider.suffix ?? '');
  syncFill(slider.inputElement);
}

function applyConfig(loaded: EyeConfig): void {
  Object.assign(config, loaded);
  for (const slider of resolvedSliders)
    setSlider(slider, loaded[slider.configKey]);
  eyeColorInput.value = rgb565ToHex(
    loaded.eye_red,
    loaded.eye_green,
    loaded.eye_blue
  );
}

// Eye + Sound sliders
const eyeSliders: SliderDefine[] = [
  {
    inputId: 'pupil-length',
    displayId: 'pupil-length-v',
    configKey: 'pupil_length',
  },
  { inputId: 'wiggle-amp', displayId: 'wiggle-amp-v', configKey: 'wiggle_amp' },
  {
    inputId: 'blink-interval',
    displayId: 'blink-interval-v',
    configKey: 'blink_interval',
  },
  {
    inputId: 'sound-threshold',
    displayId: 'sound-threshold-v',
    configKey: 'sound_threshold',
  },
];

// Expression rarity sliders
const raritySliders: SliderDefine[] = [
  {
    inputId: 'eyeroll-rarity',
    displayId: 'eyeroll-rarity-v',
    configKey: 'eyeroll_rarity',
    suffix: '%',
  },
  {
    inputId: 'startled-rarity',
    displayId: 'startled-rarity-v',
    configKey: 'startled_rarity',
    suffix: '%',
  },
  {
    inputId: 'suspicious-rarity',
    displayId: 'suspicious-rarity-v',
    configKey: 'suspicious_rarity',
    suffix: '%',
  },
  {
    inputId: 'angry-rarity',
    displayId: 'angry-rarity-v',
    configKey: 'angry_rarity',
    suffix: '%',
  },
  {
    inputId: 'yawn-rarity',
    displayId: 'yawn-rarity-v',
    configKey: 'yawn_rarity',
    suffix: '%',
  },
  {
    inputId: 'delight-rarity',
    displayId: 'delight-rarity-v',
    configKey: 'delight_rarity',
    suffix: '%',
  },
  {
    inputId: 'dizzy-rarity',
    displayId: 'dizzy-rarity-v',
    configKey: 'dizzy_rarity',
    suffix: '%',
  },
  {
    inputId: 'sin-rarity',
    displayId: 'sin-rarity-v',
    configKey: 'sin_rarity',
    suffix: '%',
  },
];

const allSliders: SliderDefine[] = [...eyeSliders, ...raritySliders];

const previewContext = previewCanvas.getContext('2d')!;

const resolvedSliders: ResolvedSlider[] = allSliders.map((slider) => ({
  ...slider,
  inputElement: document.getElementById(slider.inputId) as HTMLInputElement,
  displayElement: document.getElementById(slider.displayId)!,
}));

// Tab navigation

for (const button of tabButtons) {
  button.addEventListener('click', () => {
    for (const other of tabButtons) {
      other.classList.remove('active');
      other.setAttribute('aria-selected', 'false');
    }

    for (const panel of tabPanels) panel.classList.remove('active');

    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');
    button.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'nearest',
      inline: 'nearest',
    });
    const targetPanel = document.getElementById(
      `panel-${button.dataset.tab!}`
    )!;
    targetPanel.classList.add('active');

    if (button.dataset.tab === 'ota') initOta();
  });
}

// Eye config inputs

eyeColorInput.addEventListener('input', () => {
  const { red, green, blue } = hexToRgb565(eyeColorInput.value);
  config.eye_red = red;
  config.eye_green = green;
  config.eye_blue = blue;
});
eyeColorInput.addEventListener('change', scheduleEyeSave);

for (const slider of resolvedSliders) {
  syncFill(slider.inputElement);
  slider.inputElement.addEventListener('input', () => {
    const value = Number(slider.inputElement.value);
    slider.displayElement.textContent = String(value) + (slider.suffix ?? '');
    config[slider.configKey] = value;
    syncFill(slider.inputElement);
  });
  slider.inputElement.addEventListener('change', scheduleEyeSave);
}

// WiFi

wifiSaveButton.addEventListener('click', () => {
  void saveWifi(wifiSsidInput);
});

// Resets

// Asks first, then reports how the request went. `onSuccess` updates the page
async function confirmedReset(
  message: string,
  confirmLabel: string,
  send: () => Promise<Response>,
  onSuccess: () => Promise<void> | void
): Promise<void> {
  if (!(await isConfirmed(message, confirmLabel))) return;
  try {
    const response = await send();
    if (!response.ok) {
      showToast(false, `${translate('toastError')} (HTTP ${response.status})`);
      return;
    }
    await onSuccess();
  } catch {
    showToast(false, translate('toastNoConnection'));
  }
}

// Saves defaults for some sliders and moves them back
function resetSliders(keys: NumericEyeConfigKey[]): Promise<Response> {
  const defaults = Object.fromEntries(
    keys.map((key) => [key, DEFAULT_CONFIG[key]])
  );
  return api.saveConfig(api.encodeConfig(defaults));
}

function showSliderDefaults(keys: NumericEyeConfigKey[]): void {
  for (const slider of resolvedSliders) {
    if (keys.includes(slider.configKey)) {
      setSlider(slider, DEFAULT_CONFIG[slider.configKey]);
    }
  }
  showToast(true, translate('toastSaved'));
}

const RARITY_KEYS = raritySliders.map((slider) => slider.configKey);
const SOUND_KEYS: NumericEyeConfigKey[] = ['sound_threshold'];

configResetButton.addEventListener('click', () => {
  void confirmedReset(
    translate('modalConfigResetMsg'),
    translate('btnConfigReset'),
    api.resetConfig,
    async () => {
      applyConfig(await api.getConfig());
      showToast(true, translate('toastSaved'));
    }
  );
});

wifiResetButton.addEventListener('click', () => {
  void confirmedReset(
    translate('modalWifiResetMsg'),
    translate('modalWifiResetConfirm'),
    api.resetWifi,
    () => showToast(true, translate('toastRestarting'))
  );
});

expressionResetButton.addEventListener('click', () => {
  void confirmedReset(
    translate('modalExpressionResetMsg'),
    translate('btnExpressionReset'),
    () => resetSliders(RARITY_KEYS),
    () => showSliderDefaults(RARITY_KEYS)
  );
});

soundResetButton.addEventListener('click', () => {
  void confirmedReset(
    translate('modalSoundResetMsg'),
    translate('btnSoundReset'),
    () => resetSliders(SOUND_KEYS),
    () => showSliderDefaults(SOUND_KEYS)
  );
});

// Locale

localeSelect.addEventListener('change', () =>
  setLocale(localeSelect.value as LocaleCode)
);

// Expression buttons

async function sendExpression(mode: Expression): Promise<void> {
  try {
    const response = await api.sendExpression(mode);
    if (!response.ok) {
      showToast(false, `${translate('toastError')} (HTTP ${response.status})`);
    }
  } catch {
    showToast(false, translate('toastNoConnection'));
  }
}

const expressionButtons: [string, Expression][] = [
  ['expression-eyeroll', Expression.EyeRoll],
  ['expression-startled', Expression.Startled],
  ['expression-suspicious', Expression.Suspicious],
  ['expression-angry', Expression.Angry],
  ['expression-yawn', Expression.Yawn],
  ['expression-delight', Expression.Delight],
  ['expression-dizzy', Expression.Dizzy],
  ['expression-sin', Expression.Sin],
  ['expression-mimicry-reset', Expression.Reset],
];
for (const [id, mode] of expressionButtons) {
  document.getElementById(id)!.addEventListener('click', () => {
    void sendExpression(mode);
  });
}

// Bootstrap

localeSelect.value = getLocale();
applyTranslations();
initPreview(previewContext);
initSync();

try {
  applyConfig(await api.getConfig());
} catch {
  // Offline, the sliders keep the defaults
}
