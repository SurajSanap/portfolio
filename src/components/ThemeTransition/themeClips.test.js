import { createSceneAudio } from './themeClips';
import { createThemeScore } from './themeScore';

jest.mock('./themeScore', () => ({ createThemeScore: jest.fn() }));

const snap = { buildUp: 1360, crumble: 5540, blank: 2000 };
const doomsday = { buildUp: 6080, impact: 840, aftermath: 3080 };
const endgame = { buildUp: 10120, impact: 1200, aftermath: 3200 };
const { setImmediate } = jest.requireActual('timers');

function mockAudio() {
  const element = new EventTarget();
  Object.assign(element, {
    currentTime: 0,
    playbackRate: 1,
    play: jest.fn().mockResolvedValue(undefined),
    pause: jest.fn(),
    removeAttribute: jest.fn(),
    load: jest.fn(),
  });
  jest.spyOn(window, 'Audio').mockImplementation(() => element);
  return element;
}

beforeEach(() => jest.useFakeTimers());

afterEach(() => {
  jest.restoreAllMocks();
  createThemeScore.mockReset();
  jest.useRealTimers();
});

test.each([
  ['infinity-war', snap, 'avengers_dust_sound.mp3', 5082],
  ['doomsday', doomsday, 'I AM DOOM.mp3', 20125],
  ['endgame', endgame, 'Avengers Assemble Sound effect.mp3', 40243],
])('%s preserves the entire clip even when startup is delayed', async (mode, timing, file, duration) => {
  const audio = mockAudio();
  const timeWrites = jest.fn();
  Object.defineProperty(audio, 'currentTime', { get: () => 0, set: timeWrites });
  audio.play.mockReturnValue(new Promise(() => {}));
  const score = createSceneAudio(mode, { timing, muted: true });

  expect(audio.play).toHaveBeenCalledTimes(1);
  expect(audio.src).toBe(file);
  expect(audio.playbackRate).toBe(1);
  expect(audio.muted).toBe(true);
  score.setMuted(false);
  expect(audio.muted).toBe(false);

  const started = jest.fn();
  score.ready.then(started);
  jest.advanceTimersByTime(1200);
  await Promise.resolve();
  expect(started).not.toHaveBeenCalled();
  expect(timeWrites).not.toHaveBeenCalled();

  audio.dispatchEvent(new Event('playing'));
  await score.ready;
  expect(started).toHaveBeenCalledTimes(1);
  const initialVolume = audio.volume;
  jest.advanceTimersByTime(duration + 500);
  audio.dispatchEvent(new Event('playing'));
  expect(timeWrites).not.toHaveBeenCalled();
  expect(audio.volume).toBe(initialVolume);
  expect(audio.pause).not.toHaveBeenCalled();

  audio.dispatchEvent(new Event('ended'));
  await score.finished;
  expect(audio.pause).toHaveBeenCalledTimes(1);
  expect(audio.removeAttribute).toHaveBeenCalledWith('src');
  score.stop();
  expect(audio.pause).toHaveBeenCalledTimes(1);
});

test('a rejected Assemble clip leaves the visuals free to start silently', async () => {
  const audio = mockAudio();
  audio.play.mockRejectedValue(new Error('Audio could not start'));
  const score = createSceneAudio('endgame', { timing: endgame });

  await score.ready;
  await score.finished;
  expect(audio.pause).toHaveBeenCalledTimes(1);
  expect(createThemeScore).not.toHaveBeenCalled();
});

test('a rejected clip falls back to a full musical buildup aligned with the scene start', async () => {
  const audio = mockAudio();
  const synthesized = { setMuted: jest.fn(), stop: jest.fn() };
  createThemeScore.mockReturnValue(synthesized);
  audio.play.mockRejectedValue(new Error('Audio could not start'));
  const score = createSceneAudio('doomsday', { timing: doomsday, muted: true });
  jest.advanceTimersByTime(100);

  await new Promise(setImmediate);
  await score.ready;
  await score.finished;
  expect(audio.pause).toHaveBeenCalledTimes(1);
  expect(createThemeScore).toHaveBeenCalledWith('doomsday', {
    muted: true,
    timing: doomsday,
  });
  score.setMuted(false);
  expect(synthesized.setMuted).toHaveBeenCalledWith(false);
  score.stop();
  expect(synthesized.stop).toHaveBeenCalledTimes(1);
});

test('a clip that never starts settles through the bounded startup fallback', async () => {
  const audio = mockAudio();
  audio.play.mockReturnValue(new Promise(() => {}));
  const score = createSceneAudio('infinity-war', { timing: snap });

  jest.advanceTimersByTime(2000);
  await score.ready;
  await score.finished;
  expect(audio.pause).toHaveBeenCalledTimes(1);
  expect(createThemeScore).toHaveBeenCalledWith('infinity-war', { muted: false, timing: snap });
});
