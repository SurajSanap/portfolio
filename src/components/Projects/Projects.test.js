import React from 'react';
import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { darkTheme } from '../../utils/Themes';
import Projects from './index';

test('project filters show matching projects and All restores the full list', () => {
  render(
    <ThemeProvider theme={darkTheme}>
      <Projects openModal={{ state: false, project: null }} setOpenModal={() => {}} />
    </ThemeProvider>
  );

  expect(screen.getByRole('button', { name: 'View College.ai project details' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'MACHINE LEARNING' }));

  expect(screen.getByRole('button', { name: 'View CultiVision project details' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'View College.ai project details' })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'All' }));

  expect(screen.getByRole('button', { name: 'View College.ai project details' })).toBeInTheDocument();
});
