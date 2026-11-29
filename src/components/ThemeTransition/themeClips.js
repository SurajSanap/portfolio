import assembleUrl from '../../data/sounds/Avengers Assemble Sound effect.mp3';
import dustUrl from '../../data/sounds/avengers_dust_sound.mp3';
import doomUrl from '../../data/sounds/I AM DOOM.mp3';
import { createThemeScore, snapAudioEndMs } from './themeScore';

// Durations are measured from the decoded clips in seconds.
const clips = {
  'infinity-war': { url: dustUrl, duration: 5.082, volume: 0.65, fade: { startMs: 3910, endMs: snapAudioEndMs } },
  doomsday: { url: doomUrl, duration: 20.125, volume: 0.47 },
  endgame: { url: assembleUrl, duration: 40.243, volume: 0.48, fade: { startMs: 14000, endMs: 15000 } },
};

const silent = { ready: Promise.resolve(), finished: Promise.resolve(), setMuted() {}, stop() {} };
const startupLimit = 2000;
const stallGrace = 10000;
// Offset of the spoken "Doom" in I AM DOOM.mp3, measured from playback start.
export const doomsdayPortraitCueMs = 11760;

export function createSceneAudio(mode, { muted = false, timing, onDoomPortrait } = {}) {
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
  let cueTimer;
  let resolveReady;
  let resolveFinished;
  const ready = new Promise((resolve) => { resolveReady = resolve; });
  const finished = new Promise((resolve) => { resolveFinished = resolve; });

  function releaseClip() {
    window.clearTimeout(startTimer);
    window.clearTimeout(endTimer);
    window.clearTimeout(cueTimer);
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

  function fadeClipTail(time) {
    const { startMs, endMs } = clip.fade;
    if (time >= endMs) {
      audio.volume = 0;
      complete();
      return;
    }
    if (time < startMs) return startMs - time;
    audio.volume = clip.volume * (endMs - time) / (endMs - startMs);
    return 20;
  }

  function revealDoomPortrait(time) {
    if (time < doomsdayPortraitCueMs) return doomsdayPortraitCueMs - time;
    onDoomPortrait();
  }

  const playbackCue = clip.fade ? fadeClipTail
    : mode === 'doomsday' && onDoomPortrait ? revealDoomPortrait : null;

  function checkPlaybackCue() {
    if (!audio || !playbackCue) return;
    const remaining = playbackCue(audio.currentTime * 1000);
    if (remaining !== undefined) {
      cueTimer = window.setTimeout(checkPlaybackCue, Math.min(100, Math.max(16, remaining)));
    }
  }

  function markStarted() {
    if (started || completed) return;
    started = true;
    window.clearTimeout(startTimer);
    resolveReady();
    // Release stalled media after its planned ending.
    const plannedEnd = clip.fade?.endMs ?? clip.duration * 1000;
    endTimer = window.setTimeout(complete, plannedEnd + stallGrace);
    checkPlaybackCue();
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
