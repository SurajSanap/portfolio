import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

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
