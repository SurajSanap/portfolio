import React, { useState } from 'react';
import {
  CardContainer,
  Container,
  Desc,
  Header,
  ProjectCount,
  Title,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
  ViewControls,
  Wrapper,
} from './ProjectsStyle';
import ProjectCard from '../Cards/ProjectCards';
import { projects } from '../../data/constants';
import ProjectAtlas from './ProjectAtlas';

const filters = ['all', 'generative ai', 'machine learning', 'web app'];

const Projects = ({ setOpenModal }) => {
  const [filter, setFilter] = useState('all');
  const [view, setView] = useState('grid');
  const visibleProjects = filter === 'all'
    ? projects
    : projects.filter((project) => project.categories?.includes(filter));
  const openProject = (project) => setOpenModal({ state: true, project, projects: visibleProjects });

  return (
    <Container id="projects" aria-labelledby="projects-title">
      <Wrapper>
        <Header>
          <Title id="projects-title">Selected work<span>.</span></Title>
          <Desc>
            Projects in applied AI, computer vision, and data-driven web development.
          </Desc>
        </Header>

        <Toolbar>
          <ToggleButtonGroup role="group" aria-label="Filter projects">
            {filters.map((category) => (
              <ToggleButton
                key={category}
                type="button"
                aria-pressed={filter === category}
                $active={filter === category}
                onClick={() => setFilter(category)}
              >
                {category === 'all' ? 'All' : category.toUpperCase()}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
          <ViewControls>
            <ProjectCount aria-live="polite" aria-atomic="true">
              {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
            </ProjectCount>
            <ToggleButtonGroup role="group" aria-label="Project view">
              <ToggleButton type="button" aria-pressed={view === 'grid'} $active={view === 'grid'} onClick={() => setView('grid')}>
                Grid
              </ToggleButton>
              <ToggleButton type="button" aria-pressed={view === 'atlas'} $active={view === 'atlas'} onClick={() => setView('atlas')}>
                Atlas
              </ToggleButton>
            </ToggleButtonGroup>
          </ViewControls>
        </Toolbar>

        {view === 'atlas' ? (
          <ProjectAtlas projects={visibleProjects} onOpen={openProject} />
        ) : (
          <CardContainer key={filter}>
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={filter === 'all' && index === 0}
                order={index}
                onOpen={() => openProject(project)}
              />
            ))}
          </CardContainer>
        )}
      </Wrapper>
    </Container>
  );
};

export default Projects;
