import { renderEye } from '@/renderer';
import { config } from '@/state';

// Fixed 60 Hz ticks like the firmware, so a 120 Hz phone doesn't run it twice as fast
const TICK_MS = 1000 / 60;
// Skip huge jumps after the tab was in the background
const MAX_FRAME_MS = 50;
// Wiggle phase advanced per tick
const PHASE_STEP = 0.038;
// Eyelid open/close progress per tick while a blink is in motion
const BLINK_STEP = 0.18;
// Ticks to wait before the next blink
const BLINK_DELAY_MIN = 180;
const BLINK_DELAY_SPREAD = 300;
const BLINK_OPEN = 1;
const BLINK_CLOSED = 0;
// wiggle_amp is stored as a percentage
const WIGGLE_AMP_PERCENT = 100;

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const preview = {
  phase: 0,
  blink: BLINK_OPEN,
  blinkDirection: -1,
  blinkTimer: BLINK_DELAY_MIN,
  pendingMs: 0,
  lastTime: 0,
};

function tick(): void {
  preview.phase += PHASE_STEP;

  preview.blinkTimer--;
  if (preview.blinkTimer > 0) return;

  preview.blink = Math.max(
    BLINK_CLOSED,
    Math.min(BLINK_OPEN, preview.blink + preview.blinkDirection * BLINK_STEP)
  );
  if (preview.blink <= BLINK_CLOSED) preview.blinkDirection = 1;
  if (preview.blink < BLINK_OPEN) return;

  preview.blinkDirection = -1;
  preview.blinkTimer = Math.trunc(
    BLINK_DELAY_MIN + Math.random() * BLINK_DELAY_SPREAD
  );
}

export function initPreview(context: CanvasRenderingContext2D): void {
  function loop(time: number): void {
    const elapsed = Math.min(time - (preview.lastTime || time), MAX_FRAME_MS);
    preview.lastTime = time;

    // Reduced motion keeps a still, open eye that still follows the settings
    if (reducedMotion.matches) {
      preview.blink = BLINK_OPEN;
      preview.pendingMs = 0;
    } else {
      preview.pendingMs += elapsed;
      while (preview.pendingMs >= TICK_MS) {
        preview.pendingMs -= TICK_MS;
        tick();
      }
    }

    // Per-pixel render is costly, skip it while the eye tab is hidden
    if (context.canvas.offsetParent !== null) {
      renderEye(context, {
        eyeX: 0,
        eyeY: 0,
        blink: preview.blink,
        phase: preview.phase,
        pupilRadius: config.pupil_length,
        wiggleAmplitude: config.wiggle_amp / WIGGLE_AMP_PERCENT,
        eyeRed: config.eye_red,
        eyeGreen: config.eye_green,
        eyeBlue: config.eye_blue,
      });
    }

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
}
