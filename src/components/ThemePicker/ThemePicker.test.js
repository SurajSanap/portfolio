import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import ThemePicker from '.';

test('theme menu supports arrow navigation and restores focus when dismissed or selected', () => {
  const onThemeChange = jest.fn();
  const themes = [
    { id: 'default', label: 'Default', description: 'Warm spectrum', colors: ['#ff947e', '#ffd28c'] },
    { id: 'endgame', label: 'Endgame', description: 'Violet energy', colors: ['#a482ff', '#e0c5ff'] },
  ];
  render(<ThemePicker themes={themes} activeTheme="default" onThemeChange={onThemeChange} />);

  const trigger = screen.getByRole('button', { name: 'Cinematic themes' });
  trigger.focus();
  fireEvent.keyDown(trigger, { key: 'ArrowUp' });

  const endgame = screen.getByRole('menuitemradio', { name: 'Endgame' });
  expect(endgame).toHaveFocus();
  fireEvent.keyDown(endgame, { key: 'ArrowDown' });
  const defaultTheme = screen.getByRole('menuitemradio', { name: 'Default', checked: true });
  expect(defaultTheme).toHaveFocus();

  fireEvent.keyDown(defaultTheme, { key: 'Escape' });
  expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  expect(trigger).toHaveFocus();

  fireEvent.click(trigger);
  fireEvent.click(screen.getByRole('menuitemradio', { name: 'Endgame' }));
  expect(onThemeChange).toHaveBeenCalledWith('endgame');
  expect(trigger).toHaveFocus();
});
