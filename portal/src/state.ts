import type { EyeConfig } from '@/types';

// Same as the firmware defaults, the contract test checks it
export const DEFAULT_CONFIG: Readonly<EyeConfig> = {
  pupil_length: 70,
  wiggle_amp: 140,
  blink_interval: 180,
  eye_red: 26,
  eye_green: 5,
  eye_blue: 0,
  sound_threshold: 40,
  sin_rarity: 1,
  eyeroll_rarity: 15,
  startled_rarity: 35,
  suspicious_rarity: 28,
  angry_rarity: 55,
  yawn_rarity: 20,
  delight_rarity: 40,
  dizzy_rarity: 50,
};

// What the sliders show and the preview draws
export const config: EyeConfig = { ...DEFAULT_CONFIG };
