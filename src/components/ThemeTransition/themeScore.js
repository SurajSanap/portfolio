const silentLevel = 0.0001;
const outputLevel = 0.56;

const silentScore = {
  setMuted() {},
  stop() {},
};

function makeNoise(context) {
  const buffer = context.createBuffer(1, context.sampleRate, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let index = 0; index < samples.length; index += 1) {
    samples[index] = Math.random() * 2 - 1;
  }
  return buffer;
}

function playVoice(context, output, origin, noise, voice) {
  const { start, end, from, to, peak, attack, wave, filter, linger } = voice;
  const first = Math.max(context.currentTime, origin + start);
  const last = origin + end;
  const duration = last - first;
  if (duration < 0.012) return;

  const envelope = context.createGain();
  envelope.gain.setValueAtTime(silentLevel, first);
  envelope.gain.linearRampToValueAtTime(peak, first + duration * attack);
  if (linger) {
    envelope.gain.exponentialRampToValueAtTime(peak * 0.34, first + duration * linger);
  }
  envelope.gain.exponentialRampToValueAtTime(silentLevel, last);
  envelope.connect(output);

  let source;
  let cutoff;
  if (filter) {
    source = context.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    cutoff = context.createBiquadFilter();
    cutoff.type = filter;
    cutoff.Q.value = 0.8;
    cutoff.frequency.setValueAtTime(from, first);
    cutoff.frequency.exponentialRampToValueAtTime(to, last);
    source.connect(cutoff);
    cutoff.connect(envelope);
  } else {
    source = context.createOscillator();
    source.type = wave;
    source.frequency.setValueAtTime(from, first);
    source.frequency.exponentialRampToValueAtTime(to, last);
    source.connect(envelope);
  }

  source.onended = () => {
    source.disconnect();
    cutoff?.disconnect();
    envelope.disconnect();
  };
  source.start(first);
  source.stop(last);
}

export const snapAudioEndMs = 4350;

function snapVoices(impact, crumbleEnd) {
  const dustEnd = Math.max(impact, Math.min(crumbleEnd - 0.13, snapAudioEndMs / 1000));
  return [
    // Tension narrows just before the transient.
    { wave: 'triangle', start: 0, end: impact, from: 117, to: 291, peak: 0.065, attack: 0.86 },
    { wave: 'sine', start: 0.10, end: impact, from: 163, to: 409, peak: 0.040, attack: 0.82 },
    { filter: 'bandpass', start: 0, end: impact, from: 260, to: 1800, peak: 0.095, attack: 0.78 },
    // Two short layers give the snap both an edge and a small body.
    { filter: 'bandpass', start: impact, end: impact + 0.079, from: 3200, to: 1640, peak: 0.53, attack: 0.027 },
    { wave: 'triangle', start: impact, end: impact + 0.069, from: 385, to: 136, peak: 0.29, attack: 0.031 },
    // This surface noise tails off ahead of the blank hold.
    { filter: 'bandpass', start: impact + 0.055, end: dustEnd, from: 1580, to: 480, peak: 0.13, attack: 0.11, linger: 0.53 },
    { filter: 'highpass', start: impact + 0.08, end: Math.min(impact + 0.9, dustEnd), from: 2100, to: 1430, peak: 0.048, attack: 0.05 },
  ];
}

function doomVoices(impact, impactEnd, end) {
  const rumbleEnd = Math.max(impactEnd, end - 0.04);
  return [
    { wave: 'triangle', start: 0, end: impact, from: 50, to: 68, peak: 0.19, attack: 0.91 },
    { wave: 'sine', start: 0.21, end: impact, from: 95, to: 129, peak: 0.072, attack: 0.88 },
    { filter: 'lowpass', start: 0, end: impact, from: 136, to: 440, peak: 0.25, attack: 0.9 },
    // The falling tone and filtered noise give the strike weight on small speakers.
    { wave: 'triangle', start: impact, end: impactEnd, from: 146, to: 38, peak: 0.46, attack: 0.026 },
    { filter: 'lowpass', start: impact, end: impactEnd, from: 930, to: 126, peak: 0.43, attack: 0.02 },
    { filter: 'bandpass', start: impact + 0.10, end: Math.min(impactEnd + 0.57, rumbleEnd), from: 960, to: 237, peak: 0.12, attack: 0.10 },
    { wave: 'triangle', start: impact + 0.12, end: rumbleEnd, from: 53, to: 35, peak: 0.13, attack: 0.044, linger: 0.63 },
    { filter: 'lowpass', start: impact + 0.10, end: rumbleEnd, from: 264, to: 71, peak: 0.19, attack: 0.061, linger: 0.58 },
  ];
}

export function createThemeScore(mode, { muted = false, timing } = {}) {
  if (!timing || (mode !== 'infinity-war' && mode !== 'doomsday')) return silentScore;
  const AudioContext = window.AudioContext ?? window.webkitAudioContext;
  if (!AudioContext) return silentScore;

  const isSnap = mode === 'infinity-war';
  const impact = timing.buildUp / 1000;
  const nextPhase = impact + (isSnap ? timing.crumble : timing.impact) / 1000;
  const end = nextPhase + (isSnap ? timing.blank : timing.aftermath) / 1000;
  if (!Number.isFinite(end) || impact <= 0 || nextPhase < impact || end < nextPhase) return silentScore;
  const voices = isSnap ? snapVoices(impact, nextPhase) : doomVoices(impact, nextPhase, end);
  const triggerTime = performance.now();
  let context;
  let output;
  let cleanupTimer;
  let stopped = false;

  function stop() {
    if (stopped) return;
    stopped = true;
    window.clearTimeout(cleanupTimer);
    try {
      output?.disconnect();
      Promise.resolve(context?.close()).catch(() => {});
    } catch {
      // The context may already have been interrupted or closed.
    }
  }

  function schedule() {
    if (stopped) return;
    const elapsed = (performance.now() - triggerTime) / 1000;
    if (elapsed >= impact) {
      stop();
      return;
    }

    // Keep the cue clocks aligned even if the device takes time to resume audio.
    const origin = context.currentTime - elapsed;
    const noise = makeNoise(context);
    voices.forEach((voice) => playVoice(context, output, origin, noise, voice));
  }

  try {
    context = new AudioContext();
    output = context.createGain();
    output.gain.value = muted ? 0 : outputLevel;
    output.connect(context.destination);
    cleanupTimer = window.setTimeout(stop, end * 1000 + 250);

    if (context.state === 'running') schedule();
    else Promise.resolve(context.resume()).then(schedule).catch(stop);
  } catch {
    stop();
    return silentScore;
  }

  return {
    setMuted(value) {
      if (stopped) return;
      try {
        const now = context.currentTime;
        output.gain.cancelScheduledValues(now);
        output.gain.setTargetAtTime(value ? 0 : outputLevel, now, 0.018);
      } catch {
        stop();
      }
    },
    stop,
  };
}
