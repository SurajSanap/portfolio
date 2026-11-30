import '@testing-library/jest-dom';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';
import { themeEffectTimings } from './components/ThemeTransition';
import { createSceneAudio } from './components/ThemeTransition/themeClips';

jest.mock('./components/ThemeTransition/themeClips', () => ({ createSceneAudio: jest.fn() }));

test('the motion switch pauses effects and remembers the choice', () => {
  const { unmount } = render(<App />);
  const toggle = screen.getByTitle('Pause motion effects');
  expect(toggle).toHaveAttribute('aria-pressed', 'true');

  fireEvent.click(toggle);
  expect(document.documentElement).toHaveAttribute('data-motion', 'off');
  expect(toggle).toHaveAttribute('aria-pressed', 'false');
  unmount();

  render(<App />);
  expect(screen.getByTitle('Resume motion effects')).toHaveAttribute('aria-pressed', 'false');
  fireEvent.click(screen.getByTitle('Resume motion effects'));
  expect(document.documentElement).toHaveAttribute('data-motion', 'on');
  localStorage.removeItem('portfolio-motion');
});

test('the system reduced-motion preference leaves the hero canvas disabled', () => {
  const previousMatchMedia = window.matchMedia;
  window.matchMedia = (query) => ({
    matches: query === '(prefers-reduced-motion: reduce)',
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  });

  try {
    const { container } = render(<App />);
    expect(document.documentElement).toHaveAttribute('data-motion', 'off');
    expect(container.querySelector('#about canvas')).toBeNull();
  } finally {
    window.matchMedia = previousMatchMedia;
  }
});

test('requesting a résumé opens a draft and preserves edits when the link is revisited', async () => {
  const originalUrl = window.location.href;

  try {
    render(<App />);
    const request = screen.getByRole('link', { name: 'Request résumé' });
    const name = screen.getByRole('textbox', { name: 'Name' });
    const subject = screen.getByRole('textbox', { name: 'Subject' });
    const message = screen.getByRole('textbox', { name: 'Message' });
    expect(document.querySelector(request.hash)).toBe(screen.getByRole('form', { name: 'Contact form' }));
    expect(subject).toHaveValue('');

    fireEvent.click(request);
    await waitFor(() => expect(subject).toHaveValue('Résumé request'));
    expect(message.value).toContain('I’m [your name] from [company or organization].');
    expect(name).toHaveFocus();

    fireEvent.change(message, { target: { value: 'We would love to discuss a data engineering role.' } });
    window.history.replaceState(null, '', '#about');
    fireEvent.click(request);
    await waitFor(() => expect(window.location.hash).toBe(request.hash));
    expect(message).toHaveValue('We would love to discuss a data engineering role.');
  } finally {
    window.history.replaceState(null, '', originalUrl);
  }
});

test('the cinematic themes recolor the page, preserve form input, and remember the selection', () => {
  localStorage.setItem('portfolio-motion', 'off');

  try {
    const { unmount } = render(<App />);
    const root = document.documentElement;
    const message = screen.getByRole('textbox', { name: 'Message' });
    fireEvent.change(message, { target: { value: 'A draft message' } });
    const picker = screen.getByRole('button', { name: 'Cinematic themes' });
    expect(root.dataset.theme).toBe('default');
    expect(root.style.getPropertyValue('--background')).toBe('#ffffff');
    expect(screen.getByRole('link', { name: 'Explore projects' })).toHaveAttribute('href', '#projects');

    for (const [name, id, color] of [
      ['Doomsday', 'doomsday', '#0b1411'],
      ['Infinity War', 'infinity-war', '#19110c'],
      ['Endgame', 'endgame', '#110b1a'],
    ]) {
      fireEvent.click(picker);
      fireEvent.click(screen.getByRole('menuitemradio', { name }));
      expect(root.dataset.theme).toBe(id);
      expect(root.style.getPropertyValue('--background')).toBe(color);
      expect(message).toHaveValue('A draft message');
    }

    unmount();
    render(<App />);
    expect(root.dataset.theme).toBe('endgame');
    fireEvent.click(screen.getByRole('button', { name: 'Cinematic themes' }));
    expect(screen.getByRole('menuitemradio', { name: 'Endgame' })).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(screen.getByRole('menuitemradio', { name: 'Default' }));
    expect(root.dataset.theme).toBe('default');
    expect(root.style.getPropertyValue('--background')).toBe('#ffffff');
    expect(root.style.getPropertyValue('--hero-name')).toBe('#242632');
  } finally {
    localStorage.removeItem('portfolio-theme');
    localStorage.removeItem('portfolio-motion');
  }
});

test('quick search opens a matching project and supports browsing the full catalog', async () => {
  render(<App />);
  fireEvent.keyDown(window, { key: 'k', ctrlKey: true });

  const search = screen.getByRole('searchbox', { name: 'Search projects or sections' });
  fireEvent.change(search, { target: { value: 'shadow rag' } });
  expect(screen.getByRole('button', { name: 'Shadow Project' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'College.ai Project' })).not.toBeInTheDocument();

  fireEvent.keyDown(search, { key: 'ArrowDown' });
  const result = screen.getByRole('button', { name: 'Shadow Project' });
  expect(result).toHaveFocus();
  fireEvent.click(result);

  expect(await screen.findByRole('dialog', { name: 'Shadow' })).toBeInTheDocument();
  expect(screen.getByText('Project 5 of 6')).toBeInTheDocument();
  fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
  expect(screen.queryByRole('dialog', { name: 'Quick search' })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Next project' }));
  expect(screen.getByRole('dialog', { name: 'IndShield' })).toBeInTheDocument();
});

test.each([['Doomsday', 'doomsday'], ['Endgame', 'endgame']])(
  'another theme can replace %s while its audio is still playing',
  async (label, mode) => {
    const score = { finished: new Promise(() => {}), stop: jest.fn(), setMuted: jest.fn() };
    createSceneAudio.mockReturnValueOnce(score);
    jest.useFakeTimers();
    try {
      render(<App />);
      const picker = screen.getByRole('button', { name: 'Cinematic themes' });
      fireEvent.click(picker);
      fireEvent.click(screen.getByRole('menuitemradio', { name: label }));
      const { buildUp, impact, aftermath } = themeEffectTimings[mode];
      const reveal = Math.round(impact * 0.42);
      for (const phase of [buildUp, reveal, impact - reveal, aftermath]) {
        await act(async () => { jest.advanceTimersByTime(phase); });
      }

      expect(document.documentElement).toHaveAttribute('data-theme', mode);
      expect(score.stop).not.toHaveBeenCalled();
      fireEvent.click(picker);
      await act(async () => {
        fireEvent.click(screen.getByRole('menuitemradio', { name: 'Default' }));
      });
      expect(score.stop).toHaveBeenCalledTimes(1);
      expect(document.documentElement).toHaveAttribute('data-theme', 'default');
    } finally {
      localStorage.removeItem('portfolio-theme');
      jest.useRealTimers();
    }
  },
);
