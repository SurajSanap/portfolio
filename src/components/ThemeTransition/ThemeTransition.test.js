import '@testing-library/jest-dom';
import { playThemeTransition, themeEffectTimings } from './index';
import { createSnapVisual } from './snapVisual';
import { createSceneAudio } from './themeClips';

jest.mock('./snapVisual', () => ({ createSnapVisual: jest.fn() }));
jest.mock('./themeClips', () => ({ createSceneAudio: jest.fn() }));

const accents = ['#f5bb69', '#f2dbb8', '#b67755', '#ead5b8'];
const html = document.documentElement;
const snapTiming = themeEffectTimings['infinity-war'];
const { setImmediate } = jest.requireActual('timers');

async function advance(milliseconds) {
  jest.advanceTimersByTime(milliseconds);
  await new Promise(setImmediate);
}

function deferred() {
  let resolve;
  const promise = new Promise((complete) => { resolve = complete; });
  return { promise, resolve };
}

function controlScore() {
  const playback = deferred();
  const ending = deferred();
  const score = {
    ready: playback.promise,
    finished: ending.promise,
    setMuted: jest.fn(),
    stop: jest.fn(),
  };
  createSceneAudio.mockReturnValue(score);
  return { playback, ending, score };
}

function mountPortfolio() {
  const root = document.createElement('div');
  root.id = 'root';
  root.innerHTML = '<nav><button>Theme picker</button></nav><main><a href="#work">Work</a></main>';
  const portal = document.createElement('div');
  portal.dataset.testPortal = '';
  portal.innerHTML = '<button>Floating control</button>';
  document.body.append(root, portal);
  return { root, portal, trigger: root.querySelector('button'), link: root.querySelector('a') };
}

beforeEach(() => {
  jest.clearAllMocks();
  jest.useFakeTimers();
  createSnapVisual.mockReturnValue({ prepare: jest.fn(), start: jest.fn(), dispose: jest.fn() });
  createSceneAudio.mockReturnValue({ setMuted: jest.fn(), stop: jest.fn() });
});

afterEach(() => {
  delete html.dataset.motion;
  document.querySelector('#root')?.remove();
  document.querySelector('[data-test-portal]')?.remove();
  document.querySelector('.doom-scene')?.remove();
  document.querySelector('.assemble-scene')?.remove();
  jest.useRealTimers();
});

test('applies the palette immediately without audio or an overlay when motion is off', async () => {
  html.dataset.motion = 'off';
  const apply = jest.fn();

  await playThemeTransition({ mode: 'infinity-war', colors: accents, apply });
  await playThemeTransition({ mode: 'doomsday', colors: accents, apply });
  await playThemeTransition({ mode: 'endgame', colors: accents, apply });

  expect(apply).toHaveBeenCalledTimes(3);
  expect(createSceneAudio).not.toHaveBeenCalled();
  expect(document.querySelector('.theme-snap-scene, .doom-scene, .assemble-scene')).toBeNull();
});

test.each([[390, 680], [1440, 0], [1440, 1375]])(
  'Snap holds a blank viewport for two seconds and restores the page at %ipx from scroll %i',
  async (width, offset) => {
    const { root, portal, trigger, link } = mountPortfolio();
    const scrollTo = jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const previousWidth = window.innerWidth;
    const previousScroll = window.scrollY;
    const apply = jest.fn();
    window.innerWidth = width;
    window.scrollY = offset;
    trigger.focus();

    try {
      const completion = playThemeTransition({ mode: 'infinity-war', colors: accents, apply, muted: true });
      expect(createSceneAudio).toHaveBeenCalledWith('infinity-war', { muted: true, timing: snapTiming });
      expect(html).toHaveAttribute('data-snap-phase', 'buildup');
      expect(root).toHaveAttribute('inert');
      expect(portal).toHaveAttribute('inert');
      expect(createSnapVisual.mock.results[0].value.prepare).toHaveBeenCalledTimes(1);
      expect(createSnapVisual.mock.results[0].value.start).not.toHaveBeenCalled();

      await advance(snapTiming.buildUp);
      expect(html).toHaveAttribute('data-snap-phase', 'crumble');
      expect(createSnapVisual).toHaveBeenCalledWith({ root, colors: accents, duration: snapTiming.crumble });
      expect(createSnapVisual.mock.results[0].value.start).toHaveBeenCalledTimes(1);

      await advance(snapTiming.crumble);
      const scene = document.querySelector('.theme-snap-scene');
      expect(html).toHaveAttribute('data-snap-phase', 'blank');
      expect(scene).toBeEmptyDOMElement();
      expect(createSnapVisual.mock.results[0].value.dispose).toHaveBeenCalledTimes(1);
      expect(createSceneAudio.mock.results[0].value.stop).toHaveBeenCalledTimes(1);
      expect(apply).not.toHaveBeenCalled();
      await advance(snapTiming.blank - 1);
      expect(scene).toBeEmptyDOMElement();
      await advance(1);
      expect(html).toHaveAttribute('data-snap-phase', 'restore');
      expect(scene.querySelector('button')).toHaveTextContent('Restore Portfolio');
      expect(scene.querySelector('button')).toHaveFocus();

      window.scrollY = offset + 50;
      scene.querySelector('button').click();
      await completion;

      expect(apply).toHaveBeenCalledTimes(1);
      expect(html).not.toHaveAttribute('data-snap-phase');
      expect(document.querySelector('.theme-snap-scene')).toBeNull();
      expect(root.querySelector('a')).toBe(link);
      expect(root).not.toHaveAttribute('inert');
      expect(portal).not.toHaveAttribute('inert');
      expect(trigger).toHaveFocus();
      expect(scrollTo).toHaveBeenCalledWith(0, offset);

      const visitWork = jest.fn((event) => event.preventDefault());
      link.addEventListener('click', visitWork);
      link.click();
      expect(visitWork).toHaveBeenCalledTimes(1);

      const replay = playThemeTransition({ mode: 'infinity-war', colors: accents, apply });
      expect(html).toHaveAttribute('data-snap-phase', 'buildup');
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      await replay;
      expect(apply).toHaveBeenCalledTimes(2);
    } finally {
      window.innerWidth = previousWidth;
      window.scrollY = previousScroll;
      scrollTo.mockRestore();
    }
  },
);

test.each(['buildup', 'crumble', 'blank', 'restore'])('Escape restores the portfolio during Snap %s', async (phase) => {
  const { root } = mountPortfolio();
  const apply = jest.fn();
  const completion = playThemeTransition({ mode: 'infinity-war', colors: accents, apply });

  if (phase !== 'buildup') await advance(snapTiming.buildUp);
  if (phase === 'blank' || phase === 'restore') await advance(snapTiming.crumble);
  if (phase === 'restore') await advance(snapTiming.blank);
  expect(html).toHaveAttribute('data-snap-phase', phase);
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  await completion;

  expect(apply).toHaveBeenCalledTimes(1);
  expect(root).not.toHaveAttribute('inert');
  expect(html).not.toHaveAttribute('data-snap-phase');
});

test('Snap gives delayed audio the full buildup and waits for its ending before the blank hold', async () => {
  mountPortfolio();
  const { playback, ending, score } = controlScore();
  const completion = playThemeTransition({ mode: 'infinity-war', colors: accents, apply: jest.fn() });

  expect(html).toHaveAttribute('data-snap-phase', 'loading');
  await advance(snapTiming.buildUp + 150);
  expect(html).toHaveAttribute('data-snap-phase', 'loading');
  expect(createSnapVisual).not.toHaveBeenCalled();

  playback.resolve();
  await advance(0);
  expect(html).toHaveAttribute('data-snap-phase', 'buildup');
  await advance(snapTiming.buildUp - 1);
  expect(createSnapVisual.mock.results[0].value.start).not.toHaveBeenCalled();
  await advance(1);
  expect(html).toHaveAttribute('data-snap-phase', 'crumble');

  await advance(snapTiming.crumble + 300);
  expect(html).not.toHaveAttribute('data-snap-phase', 'blank');
  expect(score.stop).not.toHaveBeenCalled();

  ending.resolve();
  await advance(0);
  expect(html).toHaveAttribute('data-snap-phase', 'blank');
  await advance(snapTiming.blank - 1);
  expect(html).toHaveAttribute('data-snap-phase', 'blank');
  await advance(1);
  expect(document.querySelector('.theme-snap-restore')).toHaveTextContent('Restore Portfolio');
  document.querySelector('.theme-snap-restore').click();
  await completion;
  expect(score.stop).toHaveBeenCalledTimes(1);
});

test('Snap reaches the blank hold even when the audio never reports an ending', async () => {
  mountPortfolio();
  const { playback, score } = controlScore();
  const completion = playThemeTransition({ mode: 'infinity-war', colors: accents, apply: jest.fn() });

  playback.resolve();
  await advance(0);
  await advance(snapTiming.buildUp);
  await advance(snapTiming.crumble);
  await advance(649);
  expect(html).toHaveAttribute('data-snap-phase', 'crumble');
  await advance(1);
  expect(html).toHaveAttribute('data-snap-phase', 'blank');
  expect(score.stop).toHaveBeenCalledTimes(1);

  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  await completion;
});

test('Escape cancels Snap while the clip is still loading', async () => {
  const { root } = mountPortfolio();
  const { playback, score } = controlScore();
  const apply = jest.fn();
  const completion = playThemeTransition({ mode: 'infinity-war', colors: accents, apply });

  expect(html).toHaveAttribute('data-snap-phase', 'loading');
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  await completion;
  playback.resolve();
  await advance(snapTiming.buildUp);

  expect(createSnapVisual).not.toHaveBeenCalled();
  expect(score.stop).toHaveBeenCalledTimes(1);
  expect(apply).toHaveBeenCalledTimes(1);
  expect(root).not.toHaveAttribute('inert');
  expect(html).not.toHaveAttribute('data-snap-phase');
});

test.each([['doomsday', '.doom-scene'], ['endgame', '.assemble-scene']])(
  '%s reaches impact and aftermath, then replays after cleanup',
  async (mode, selector) => {
    const timing = themeEffectTimings[mode];
    const revealAt = Math.round(timing.impact * 0.42);
    for (let replay = 0; replay < 2; replay += 1) {
      const apply = jest.fn();
      const completion = playThemeTransition({ mode, colors: accents, apply });
      const visual = document.querySelector(selector);

      expect(visual).toHaveAttribute('data-phase', 'buildup');
      expect(apply).not.toHaveBeenCalled();
      await advance(timing.buildUp);
      expect(visual).toHaveAttribute('data-phase', 'impact');
      await advance(revealAt);
      expect(apply).toHaveBeenCalledTimes(1);
      await advance(timing.impact - revealAt);
      expect(visual).toHaveAttribute('data-phase', 'aftermath');
      await advance(timing.aftermath);
      await completion;
      expect(visual).not.toBeInTheDocument();
    }
  },
);

test.each([
  ['doomsday', 'native ending', '.doom-scene', 6080, 10000],
  ['doomsday', 'abort', '.doom-scene', 6080, 10000],
  ['endgame', 'native ending', '.assemble-scene', 10120, 16020],
  ['endgame', 'abort', '.assemble-scene', 10120, 16020],
])('%s releases the visuals before audio %s', async (mode, finish, selector, buildup, duration) => {
  const timing = themeEffectTimings[mode];
  const revealAt = Math.round(timing.impact * 0.42);
  const { playback, ending, score } = controlScore();
  const controller = new AbortController();
  const onVisualComplete = jest.fn();
  const apply = jest.fn();
  const settled = jest.fn();
  const completion = playThemeTransition({
    mode, colors: accents, apply, signal: controller.signal, onVisualComplete,
  }).then(settled);

  expect(timing.buildUp).toBe(buildup);
  expect(timing.buildUp + timing.impact + timing.aftermath).toBe(duration);
  await advance(700);
  expect(document.querySelector(selector)).toBeNull();
  playback.resolve();
  await advance(0);

  const visual = document.querySelector(selector);
  expect(visual).toHaveAttribute('data-phase', 'buildup');
  await advance(timing.buildUp - 1);
  expect(visual).toHaveAttribute('data-phase', 'buildup');
  await advance(1);
  expect(visual).toHaveAttribute('data-phase', 'impact');
  await advance(revealAt);
  await advance(timing.impact - revealAt);
  await advance(timing.aftermath);

  expect(visual).not.toBeInTheDocument();
  expect(onVisualComplete).toHaveBeenCalledTimes(1);
  expect(score.stop).not.toHaveBeenCalled();
  expect(settled).not.toHaveBeenCalled();

  if (finish === 'abort') controller.abort();
  else ending.resolve();
  await completion;

  expect(apply).toHaveBeenCalledTimes(1);
  expect(score.stop).toHaveBeenCalledTimes(1);
});
