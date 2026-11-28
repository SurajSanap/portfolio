import { createThemeScore } from './themeScore';

const snapTiming = { buildUp: 2000, crumble: 5000, blank: 2000 };
const doomTiming = { buildUp: 2400, impact: 800, aftermath: 5500 };
const originalAudioContext = window.AudioContext;
const { setImmediate } = jest.requireActual('timers');

function audioParam() {
  return {
    value: 1,
    setValueAtTime: jest.fn(),
    linearRampToValueAtTime: jest.fn(),
    exponentialRampToValueAtTime: jest.fn(),
    cancelScheduledValues: jest.fn(),
    setTargetAtTime: jest.fn(),
  };
}

function mockAudioContext(state = 'running') {
  const sources = [];
  const output = { gain: audioParam(), connect: jest.fn(), disconnect: jest.fn() };
  const createSource = () => {
    const node = {
      frequency: audioParam(),
      connect: jest.fn(),
      disconnect: jest.fn(),
      start: jest.fn(),
      stop: jest.fn(),
    };
    sources.push(node);
    return node;
  };
  const context = {
    currentTime: 10,
    state,
    sampleRate: 24,
    destination: {},
    createBuffer: () => ({ getChannelData: () => new Float32Array(24) }),
    createOscillator: createSource,
    createBufferSource: createSource,
    createBiquadFilter: () => ({
      Q: audioParam(), frequency: audioParam(), connect: jest.fn(), disconnect: jest.fn(),
    }),
    createGain: jest.fn(() => ({ gain: audioParam(), connect: jest.fn(), disconnect: jest.fn() }))
      .mockReturnValueOnce(output),
    resume: jest.fn().mockResolvedValue(undefined),
    close: jest.fn().mockResolvedValue(undefined),
  };
  window.AudioContext = jest.fn(() => context);
  return { context, output, sources };
}

beforeEach(() => {
  jest.useFakeTimers();
  jest.spyOn(performance, 'now').mockReturnValue(100);
});

afterEach(() => {
  window.AudioContext = originalAudioContext;
  jest.restoreAllMocks();
  jest.useRealTimers();
});

test('the Snap schedules a sharp cue at impact, goes silent before the blank, and supports mute', () => {
  const { context, output, sources } = mockAudioContext();
  const score = createThemeScore('infinity-war', { muted: true, timing: snapTiming });

  expect(output.gain.value).toBe(0);
  expect(sources.filter(({ start }) => start.mock.calls[0][0] === 12)).toHaveLength(2);
  expect(Math.max(...sources.map(({ stop }) => stop.mock.calls[0][0]))).toBeLessThan(17);

  score.setMuted(false);
  expect(output.gain.setTargetAtTime).toHaveBeenCalledWith(expect.any(Number), 10, 0.018);
  score.setMuted(true);
  expect(output.gain.setTargetAtTime).toHaveBeenLastCalledWith(0, 10, 0.018);
  score.stop();
  score.stop();
  expect(output.disconnect).toHaveBeenCalledTimes(1);
  expect(context.close).toHaveBeenCalledTimes(1);
});

test('Doomsday requests audio immediately and holds the rumble through its aftermath', async () => {
  const { context, sources } = mockAudioContext('suspended');
  const score = createThemeScore('doomsday', { muted: false, timing: doomTiming });
  expect(context.resume).toHaveBeenCalledTimes(1);

  await new Promise(setImmediate);
  expect(sources.filter(({ start }) => start.mock.calls[0][0] === 12.4)).toHaveLength(2);
  expect(Math.max(...sources.map(({ stop }) => stop.mock.calls[0][0]))).toBeGreaterThan(18.5);
  score.stop();
});

test('a blocked audio context closes without surfacing an error to the animation', async () => {
  const { context, sources } = mockAudioContext('suspended');
  context.resume.mockRejectedValue(new Error('Audio disabled'));

  const score = createThemeScore('doomsday', { timing: doomTiming });
  await new Promise(setImmediate);

  expect(context.close).toHaveBeenCalledTimes(1);
  expect(sources).toHaveLength(0);
  expect(() => score.setMuted(true)).not.toThrow();
});
