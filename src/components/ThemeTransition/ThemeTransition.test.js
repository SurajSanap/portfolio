import { playThemeTransition } from './index';

jest.mock('./ash', () => ({
  createAshMask: () => 'url("ash.png")',
  createAshOverlay: () => null,
}));

const accents = ['#f5bb69', '#f2dbb8', '#b67755', '#ead5b8'];

afterEach(() => {
  delete document.documentElement.dataset.motion;
  jest.useRealTimers();
});

test('applies the new palette once without an overlay when motion is off', async () => {
  document.documentElement.dataset.motion = 'off';
  const apply = jest.fn();

  await playThemeTransition({ mode: 'infinity-war', colors: accents, apply });

  expect(apply).toHaveBeenCalledTimes(1);
  expect(document.querySelector('.theme-transition-ash')).toBeNull();
  expect(document.documentElement.dataset.themeFx).toBeUndefined();
});

test('switches palettes during the forge sweep and removes the overlay afterward', async () => {
  jest.useFakeTimers();
  const apply = jest.fn();
  const completion = playThemeTransition({ mode: 'doomsday', colors: accents, apply });
  const overlay = document.querySelector('.theme-transition-light');

  expect(overlay?.dataset.effect).toBe('doomsday');
  expect(apply).not.toHaveBeenCalled();
  jest.advanceTimersByTime(430);
  await Promise.resolve();
  await Promise.resolve();
  await Promise.resolve();
  expect(apply).toHaveBeenCalledTimes(1);

  jest.advanceTimersByTime(470);
  await completion;

  expect(document.querySelector('.theme-transition-light')).toBeNull();
  expect(document.documentElement.dataset.themeFx).toBeUndefined();
  expect(apply).toHaveBeenCalledTimes(1);
});

test('uses the old page snapshot for dust when view transitions are available', async () => {
  const previousCss = window.CSS;
  const previousStart = document.startViewTransition;
  const root = document.documentElement;
  const apply = jest.fn();
  window.CSS = { supports: () => true };
  document.startViewTransition = jest.fn((update) => {
    expect(root.dataset.themeFx).toBe('snapshot-ash');
    expect(root.style.getPropertyValue('--theme-ash-mask')).toBe('url("ash.png")');
    const updated = update();
    return { ready: updated, finished: updated };
  });

  try {
    await playThemeTransition({ mode: 'infinity-war', colors: accents, apply });
    expect(document.startViewTransition).toHaveBeenCalledTimes(1);
    expect(apply).toHaveBeenCalledTimes(1);
    expect(root.style.getPropertyValue('--theme-ash-mask')).toBe('');
    expect(root.dataset.themeFx).toBeUndefined();
  } finally {
    window.CSS = previousCss;
    document.startViewTransition = previousStart;
  }
});
