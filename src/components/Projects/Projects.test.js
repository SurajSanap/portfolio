import React from 'react';
import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { projects } from '../../data/constants';
import { darkTheme, portfolioThemes } from '../../utils/Themes';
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

test('the project atlas follows the filters and opens the selected project with its visible peers', () => {
  const openProject = jest.fn();
  render(
    <ThemeProvider theme={darkTheme}>
      <Projects setOpenModal={openProject} />
    </ThemeProvider>
  );

  fireEvent.click(screen.getByRole('button', { name: 'Atlas' }));
  expect(screen.getByRole('button', { name: 'College.ai' })).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(screen.getByRole('button', { name: 'MACHINE LEARNING' }));
  expect(screen.queryByRole('button', { name: 'College.ai' })).not.toBeInTheDocument();

  const shadow = screen.getByRole('button', { name: 'Shadow' });
  fireEvent.click(shadow);
  expect(shadow).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('heading', { name: 'Shadow' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'View Shadow project details' }));
  const selection = openProject.mock.calls[0][0];
  expect(selection.state).toBe(true);
  expect(selection.project.title).toBe('Shadow');
  expect(selection.projects.map(({ title }) => title)).toEqual(['CultiVision', 'My Future Stock', 'Shadow', 'IndShield']);

  fireEvent.click(screen.getByRole('button', { name: 'Grid' }));
  expect(screen.queryByRole('heading', { name: 'Project atlas' })).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'View IndShield project details' })).toBeInTheDocument();
});

test('changing themes swaps all six grid covers and preserves the selected Atlas preview', () => {
  const openProject = jest.fn();
  const gallery = (theme) => (
    <ThemeProvider theme={theme.styled}>
      <Projects setOpenModal={openProject} />
    </ThemeProvider>
  );
  const { container, rerender } = render(gallery(portfolioThemes[0]));
  const thumbnailUrls = () => Array.from(container.querySelectorAll('#projects img'), (image) => image.getAttribute('src'));
  const themePath = (theme) => `${process.env.PUBLIC_URL ?? ''}/project-thumbnails/${theme.id}`;

  for (const theme of portfolioThemes) {
    rerender(gallery(theme));
    expect(thumbnailUrls()).toEqual(projects.map(({ thumbnail }) => `${themePath(theme)}/${thumbnail}.jpg`));
  }

  fireEvent.click(screen.getByRole('button', { name: 'Atlas' }));
  fireEvent.click(screen.getByRole('button', { name: 'Shadow' }));
  for (const theme of portfolioThemes) {
    rerender(gallery(theme));
    expect(screen.getByRole('button', { name: 'Shadow' })).toHaveAttribute('aria-pressed', 'true');
    expect(thumbnailUrls()).toEqual([`${themePath(theme)}/shadow.jpg`]);
  }
});
