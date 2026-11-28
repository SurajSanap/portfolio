import assembleUrl from '../../data/sounds/Avengers Assemble Sound effect.mp3';
import dustUrl from '../../data/sounds/avengers_dust_sound.mp3';
import doomUrl from '../../data/sounds/I AM DOOM.mp3';
import { createThemeScore } from './themeScore';

// Durations are measured from the decoded clips in seconds.
const clips = {
  'infinity-war': { url: dustUrl, duration: 5.082, volume: 0.65 },
  doomsday: { url: doomUrl, duration: 20.125, volume: 0.47 },
  endgame: { url: assembleUrl, duration: 40.243, volume: 0.48 },
};

const silent = { ready: Promise.resolve(), finished: Promise.resolve(), setMuted() {}, stop() {} };
const startupLimit = 2000;
const stallGrace = 10000;

export function createSceneAudio(mode, { muted = false, timing } = {}) {
  if (!Object.prototype.hasOwnProperty.call(clips, mode) || !timing) return silent;
  const clip = clips[mode];

  const visualTail = mode === 'infinity-war' ? timing.crumble : timing.impact + timing.aftermath;
  if (!(timing.buildUp > 0 && visualTail > 0)) return silent;

  let started = false;
  let completed = false;
  let stopped = false;
  let currentMute = muted;
  let fallback;
  let audio;
  let endTimer;
  let startTimer;
  let resolveReady;
  let resolveFinished;
  const ready = new Promise((resolve) => { resolveReady = resolve; });
  const finished = new Promise((resolve) => { resolveFinished = resolve; });

  function releaseClip() {
    window.clearTimeout(startTimer);
    window.clearTimeout(endTimer);
    if (!audio) return;
    const element = audio;
    audio = null;
    element.removeEventListener('error', handleFailure);
    element.removeEventListener('playing', markStarted);
    element.removeEventListener('ended', complete);
    try {
      element.pause();
      element.removeAttribute('src');
      element.load();
    } catch {
      // A media element may already have been torn down by the browser.
    }
  }

  function complete() {
    if (completed) return;
    completed = true;
    releaseClip();
    resolveReady();
    resolveFinished();
  }

  function handleFailure() {
    if (completed) return;
    complete();
    if (!started && mode !== 'endgame') {
      try {
        fallback = createThemeScore(mode, { muted: currentMute, timing });
      } catch {
        // The visuals still start when both audio sources are unavailable.
      }
    }
  }

  function markStarted() {
    if (started || completed) return;
    started = true;
    window.clearTimeout(startTimer);
    resolveReady();
    // The media's ended event normally finishes the score.
    endTimer = window.setTimeout(complete, clip.duration * 1000 + stallGrace);
  }

  try {
    audio = new Audio();
    audio.preload = 'auto';
    audio.muted = currentMute;
    audio.volume = clip.volume;
    audio.addEventListener('error', handleFailure, { once: true });
    audio.addEventListener('playing', markStarted);
    audio.addEventListener('ended', complete, { once: true });
    audio.src = clip.url;
    startTimer = window.setTimeout(handleFailure, startupLimit);
    // Request playback in the initiating click so browser autoplay policy permits it.
    audio.play()?.then(markStarted, handleFailure);
  } catch {
    handleFailure();
  }

  return {
    ready,
    finished,
    setMuted(value) {
      currentMute = value;
      if (audio) audio.muted = value;
      fallback?.setMuted(value);
    },
    stop() {
      if (stopped) return;
      stopped = true;
      complete();
      fallback?.stop();
    },
  };
}
