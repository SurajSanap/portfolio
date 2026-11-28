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
  Wrapper,
} from './ProjectsStyle';
import ProjectCard from '../Cards/ProjectCards';
import { projects } from '../../data/constants';

const filters = ['all', 'generative ai', 'machine learning', 'web app'];

const Projects = ({ setOpenModal }) => {
  const [filter, setFilter] = useState('all');
  const visibleProjects = filter === 'all'
    ? projects
    : projects.filter((project) => project.categories?.includes(filter));

  return (
    <Container id="projects" aria-labelledby="projects-title">
      <Wrapper>
        <Header>
          <Title id="projects-title">Selected work<span>.</span></Title>
          <Desc>
            Explore the AI tools, machine learning models, and web apps I’ve built.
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
          <ProjectCount aria-live="polite" aria-atomic="true">
            {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
          </ProjectCount>
        </Toolbar>

        <CardContainer key={filter}>
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={filter === 'all' && index === 0}
              order={index}
              onOpen={() => setOpenModal({ state: true, project, projects: visibleProjects })}
            />
          ))}
        </CardContainer>
      </Wrapper>
    </Container>
  );
};

export default Projects;
