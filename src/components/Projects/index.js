import React from 'react'
import { useState } from 'react'
import { Container, Wrapper, Title, Desc, CardContainer, ToggleButtonGroup, ToggleButton, Divider } from './ProjectsStyle'
import ProjectCard from '../Cards/ProjectCards'
import { projects } from '../../data/constants'

const filters = ['all', 'generative ai', 'machine learning', 'web app'];

const Projects = ({openModal,setOpenModal}) => {
  const [toggle, setToggle] = useState('all');
  const visibleProjects = toggle === 'all'
    ? projects
    : projects.filter((project) => project.categories?.includes(toggle));

  return (
    <Container id="projects">
      <Wrapper>
        <Title>Projects</Title>
        <Desc>
          I have worked on a wide range of projects, from generative AI to machine learning. Here are some of my projects.
        </Desc>
        <ToggleButtonGroup aria-label="Filter projects">
          {filters.map((filter, index) => (
            <React.Fragment key={filter}>
              {index > 0 && <Divider />}
              <ToggleButton
                type="button"
                aria-pressed={toggle === filter}
                $active={toggle === filter}
                onClick={() => setToggle(filter)}
              >
                {filter === 'all' ? 'All' : filter.toUpperCase()}
              </ToggleButton>
            </React.Fragment>
          ))}
        </ToggleButtonGroup>
        <CardContainer>
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              openModal={openModal}
              setOpenModal={setOpenModal}
            />
          ))}
        </CardContainer>
      </Wrapper>
    </Container>
  )
}

export default Projects