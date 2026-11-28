import { createAshMask, createAshOverlay } from './ash';
import './ThemeTransition.css';

const ashDuration = 920;
const timedEffects = {
  doomsday: { duration: 900, revealAt: 430 },
  'infinity-war': { duration: ashDuration, revealAt: 420 },
  endgame: { duration: 970, revealAt: 380 },
};

function motionAvailable() {
  return !document.hidden && document.documentElement.dataset.motion !== 'off'
    && !window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
}

function delayWhileVisible(milliseconds) {
  if (!motionAvailable() || milliseconds <= 0) return Promise.resolve();
  return new Promise((resolve) => {
    const finish = () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', finish);
      resolve();
    };
    const timer = window.setTimeout(finish, milliseconds);
    document.addEventListener('visibilitychange', finish);
  });
}

function createLightOverlay(mode, colors) {
  const overlay = document.createElement('div');
  overlay.className = 'theme-transition-light';
  overlay.dataset.effect = mode;
  overlay.setAttribute('aria-hidden', 'true');
  overlay.style.setProperty('--fx-light', colors[0]);
  overlay.style.setProperty('--fx-mid', colors[1]);
  overlay.style.setProperty('--fx-tail', colors[2]);
  if (mode === 'endgame') overlay.appendChild(document.createElement('span'));
  return overlay;
}

async function runTimedEffect(mode, colors, update, ashMask) {
  const { duration, revealAt } = timedEffects[mode];
  const root = document.documentElement;
  const isAsh = mode === 'infinity-war';
  const dust = isAsh ? createAshOverlay(colors, duration) : null;
  const overlay = isAsh ? dust?.canvas : createLightOverlay(mode, colors);

  try {
    root.dataset.themeFx = isAsh ? 'live-ash' : mode;
    if (ashMask) root.style.setProperty('--theme-ash-mask', ashMask);
    if (overlay) document.body.appendChild(overlay);
    dust?.start();
    await delayWhileVisible(revealAt);
    await update();
    await delayWhileVisible(duration - revealAt);
  } finally {
    dust?.dispose();
    overlay?.remove();
    root.style.removeProperty('--theme-ash-mask');
    delete root.dataset.themeFx;
  }
}

async function runSnapshotAsh(colors, update, ashMask) {
  const root = document.documentElement;
  const dust = createAshOverlay(colors, ashDuration);
  let transition;
  const skipWhenHidden = () => {
    if (document.hidden) transition?.skipTransition();
  };
  try {
    root.dataset.themeFx = 'snapshot-ash';
    root.style.setProperty('--theme-ash-mask', ashMask);
    if (dust) document.body.appendChild(dust.canvas);
    transition = document.startViewTransition(update);
    transition.ready.then(() => dust?.start(), () => {});
    document.addEventListener('visibilitychange', skipWhenHidden);
    await transition.finished;
  } finally {
    document.removeEventListener('visibilitychange', skipWhenHidden);
    dust?.dispose();
    root.style.removeProperty('--theme-ash-mask');
    delete root.dataset.themeFx;
  }
}

export async function playThemeTransition({ mode, colors = [], apply }) {
  let result;
  const update = () => {
    result ??= Promise.resolve().then(apply);
    return result;
  };
  if (!Object.prototype.hasOwnProperty.call(timedEffects, mode) || !motionAvailable()) return update();

  try {
    const ashMask = mode === 'infinity-war' ? createAshMask() : null;
    const canAnimateSnapshot = ashMask && typeof document.startViewTransition === 'function'
      && window.CSS?.supports('selector(::view-transition-old(root))');
    if (canAnimateSnapshot) {
      try {
        await runSnapshotAsh(colors, update, ashMask);
      } catch {
        if (!result) await runTimedEffect(mode, colors, update, ashMask);
      }
    } else {
      await runTimedEffect(mode, colors, update, ashMask);
    }
  } catch {
    // Applying a theme should still work if decorative rendering is unavailable.
  }
  return update();
}
