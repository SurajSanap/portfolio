import React from 'react';
import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { darkTheme } from '../../utils/Themes';
import ProjectDetails from '../ProjectDetails';
import Projects from './index';

test('project filters show matching projects and All restores the full list', () => {
  render(
    <ThemeProvider theme={darkTheme}>
      <Projects setOpenModal={() => {}} />
    </ThemeProvider>
  );

  expect(screen.getByRole('button', { name: 'View College.ai project details' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'MACHINE LEARNING' }));

  expect(screen.getByRole('button', { name: 'View CultiVision project details' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'View College.ai project details' })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'All' }));

  expect(screen.getByRole('button', { name: 'View College.ai project details' })).toBeInTheDocument();
});

test('project details navigation follows the active filter and wraps at the end', () => {
  function Gallery() {
    const [openModal, setOpenModal] = React.useState({ state: false, project: null });

    return (
      <ThemeProvider theme={darkTheme}>
        <Projects setOpenModal={setOpenModal} />
        <ProjectDetails openModal={openModal} setOpenModal={setOpenModal} />
      </ThemeProvider>
    );
  }

  render(<Gallery />);

  fireEvent.click(screen.getByRole('button', { name: 'GENERATIVE AI' }));
  fireEvent.click(screen.getByRole('button', { name: 'View Shadow project details' }));

  expect(screen.getByRole('dialog', { name: 'Shadow' })).toBeInTheDocument();
  expect(screen.getByText('Project 3 of 3')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Next project' }));

  expect(screen.getByRole('dialog', { name: 'College.ai' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'View Code' })).toHaveAttribute(
    'href',
    'https://github.com/SurajSanap/College.ai-main',
  );

  fireEvent.click(screen.getByRole('button', { name: 'Previous project' }));
  fireEvent.keyDown(screen.getByRole('dialog', { name: 'Shadow' }), { key: 'Escape' });

  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
