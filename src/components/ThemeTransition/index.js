import { createSnapVisual } from './snapVisual';
import { createDoomsdayVisual } from './doomsdayVisual';
import { createAssembleVisual } from './assembleVisual';
import { createSceneAudio } from './themeClips';
import './ThemeTransition.css';

// Durations in milliseconds. The Snap waits for a visitor after the blank hold.
export const themeEffectTimings = {
  'infinity-war': { buildUp: 1360, crumble: 5450, blank: 2000 },
  doomsday: { buildUp: 6080, impact: 840, aftermath: 3080 },
  // The main hit in the full Assemble recording is 10.12 seconds in.
  endgame: { buildUp: 10120, impact: 1200, aftermath: 4700 },
};

const phasedVisuals = {
  doomsday: createDoomsdayVisual,
  endgame: createAssembleVisual,
};
const snapAudioTailLimit = 650;

function motionAvailable() {
  return !document.hidden && document.documentElement.dataset.motion !== 'off'
    && !window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
}

function waitFor(milliseconds, signal) {
  if (signal.aborted) return Promise.resolve(false);

  return new Promise((resolve) => {
    const finish = (elapsed) => {
      window.clearTimeout(timer);
      signal.removeEventListener('abort', cancel);
      resolve(elapsed);
    };
    const cancel = () => finish(false);
    const timer = milliseconds === undefined ? undefined : window.setTimeout(() => finish(true), milliseconds);
    signal.addEventListener('abort', cancel, { once: true });
  });
}

function waitForAudio(cue, signal, maxWait) {
  if (signal.aborted) return Promise.resolve(false);

  return new Promise((resolve) => {
    const finish = (completed) => {
      window.clearTimeout(timer);
      signal.removeEventListener('abort', cancel);
      resolve(completed);
    };
    const cancel = () => finish(false);
    const timer = maxWait === undefined ? undefined : window.setTimeout(() => finish(true), maxWait);
    signal.addEventListener('abort', cancel, { once: true });
    cue.then(() => finish(true), () => finish(true));
  });
}

function setSnapPhase(scene, phase) {
  document.documentElement.dataset.snapPhase = phase;
  scene.dataset.phase = phase;
}

async function runSnap({ colors, timing, update, controller, score, stopScore }) {
  const { signal } = controller;
  const html = document.documentElement;
  const root = document.getElementById('root');
  if (!root) return;

  const previousFocus = document.activeElement;
  const originalScroll = { left: window.scrollX, top: window.scrollY };
  const pageControls = Array.from(document.body.children).filter((element) => (
    element instanceof HTMLElement && !element.matches('script, style, link, [inert]')
  ));
  const scene = document.createElement('div');
  scene.className = 'theme-snap-scene';
  scene.tabIndex = -1;
  scene.style.setProperty('--snap-build-up', `${timing.buildUp}ms`);
  scene.style.setProperty('--snap-crumble-time', `${timing.crumble}ms`);

  const restore = () => controller.abort();
  const listenForEscape = (event) => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    restore();
  };

  let visual;
  try {
    document.body.appendChild(scene);
    scene.focus({ preventScroll: true });
    pageControls.forEach((element) => element.setAttribute('inert', ''));
    window.addEventListener('keydown', listenForEscape, true);
    if (score?.ready) {
      setSnapPhase(scene, 'loading');
      if (!await waitForAudio(score.ready, signal)) return;
    }
    setSnapPhase(scene, 'buildup');

    const buildup = waitFor(timing.buildUp, signal);
    try {
      visual = createSnapVisual({ root, colors, duration: timing.crumble });
      visual.prepare();
    } catch {
      // Decorative rendering stays optional when measurement fails.
    }
    if (!await buildup) return;

    setSnapPhase(scene, 'crumble');
    try {
      visual.start();
    } catch {
      // The scene still reaches the blank hold if decorative rendering fails.
    }
    if (!await waitFor(timing.crumble, signal)) return;
    if (score?.finished && !await waitForAudio(score.finished, signal, snapAudioTailLimit)) return;

    visual?.dispose();
    visual = null;
    stopScore();
    setSnapPhase(scene, 'blank');
    if (!await waitFor(timing.blank, signal)) return;

    setSnapPhase(scene, 'restore');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-snap-restore';
    button.textContent = 'Restore Portfolio';
    button.addEventListener('click', restore, { once: true });
    scene.appendChild(button);
    button.focus({ preventScroll: true });
    await waitFor(undefined, signal);
  } finally {
    try {
      update();
    } finally {
      visual?.dispose();
      window.removeEventListener('keydown', listenForEscape, true);
      scene.remove();
      pageControls.forEach((element) => element.removeAttribute('inert'));
      try {
        if (window.scrollX !== originalScroll.left || window.scrollY !== originalScroll.top) {
          window.scrollTo(originalScroll.left, originalScroll.top);
        }
      } finally {
        delete html.dataset.snapPhase;
      }
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    }
  }
}

async function runPhasedVisual({ mode, colors, timing, update, signal }) {
  const visual = phasedVisuals[mode]({ colors, timing });
  const revealAt = Math.round(timing.impact * 0.42);
  try {
    if (!await waitFor(timing.buildUp, signal)) return;
    visual.impact();
    if (!await waitFor(revealAt, signal)) return;
    update();
    if (!await waitFor(timing.impact - revealAt, signal)) return;
    visual.aftermath();
    await waitFor(timing.aftermath, signal);
  } finally {
    visual.dispose();
  }
}

export async function playThemeTransition({
  mode, colors = [], apply, muted = false, onScore, onVisualComplete, onDoomPortrait, signal,
}) {
  let applied = false;
  const update = () => {
    if (applied) return;
    applied = true;
    apply();
  };
  const timing = Object.prototype.hasOwnProperty.call(themeEffectTimings, mode) && themeEffectTimings[mode];
  if (!timing || signal?.aborted || !motionAvailable()) {
    update();
    return;
  }

  const controller = new AbortController();
  const cancel = () => controller.abort();
  const cancelWhenHidden = () => {
    if (document.hidden) cancel();
  };
  signal?.addEventListener('abort', cancel, { once: true });
  document.addEventListener('visibilitychange', cancelWhenHidden);

  let score;
  const stopScore = () => {
    if (!score) return;
    score.stop();
    score = null;
    onScore?.(null);
  };

  try {
    try {
      score = createSceneAudio(mode, onDoomPortrait ? { muted, timing, onDoomPortrait } : { muted, timing });
    } catch {
      // Sound is optional and never changes the scene's timing.
    }
    onScore?.(score);
    const options = { mode, colors, timing, update, controller, score, stopScore, signal: controller.signal };
    if (mode === 'infinity-war') {
      await runSnap(options);
    } else {
      if (score?.ready && !await waitForAudio(score.ready, options.signal)) return;
      await runPhasedVisual(options);
      if (!options.signal.aborted) {
        onVisualComplete?.();
        if (score?.finished) await waitForAudio(score.finished, options.signal);
      }
    }
  } finally {
    stopScore();
    signal?.removeEventListener('abort', cancel);
    document.removeEventListener('visibilitychange', cancelWhenHidden);
    update();
  }
}
