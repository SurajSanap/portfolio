import CloseRounded from '@mui/icons-material/CloseRounded';
import GitHub from '@mui/icons-material/GitHub';
import LinkedIn from '@mui/icons-material/LinkedIn';
import { Dialog, DialogContent, useMediaQuery } from '@mui/material';
import React, { useLayoutEffect, useRef } from 'react';
import styled from 'styled-components';
import { projects } from '../../data/constants';

const ProjectDialog = styled(Dialog)`
  && .MuiBackdrop-root {
    background: rgba(4, 7, 13, 0.74);
    backdrop-filter: blur(8px);
  }

  && .MuiDialog-paper {
    width: min(100% - 1.5rem, 52rem);
    max-width: none;
    max-height: calc(100% - 1.5rem);
    margin: 0.75rem;
    border: 1px solid rgba(162, 169, 255, 0.28);
    border-radius: clamp(1rem, 3vw, 1.5rem);
    background: ${({ theme }) => theme.card};
    color: ${({ theme }) => theme.text_primary};
    box-shadow: 0 1.5rem 7rem rgba(0, 0, 0, 0.55);
  }
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: none;
  gap: 0.35rem 0.75rem;
  padding: 0.65rem clamp(0.65rem, 3vw, 1.75rem);
  border-bottom: 1px solid rgba(166, 187, 222, 0.14);
`;

const Position = styled.span`
  color: ${({ theme }) => theme.text_secondary};
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
`;

const ControlGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;
`;

const Control = styled.button`
  display: inline-flex;
  min-width: 2.75rem;
  min-height: 2.75rem;
  justify-content: center;
  align-items: center;
  padding: 0.4rem clamp(0.4rem, 1.5vw, 0.75rem);
  border: 1px solid transparent;
  border-radius: 0.55rem;
  background: transparent;
  color: ${({ theme }) => theme.text_primary};
  font: inherit;
  font-size: 0.875rem;
  cursor: pointer;

  &:hover {
    border-color: rgba(166, 187, 222, 0.22);
    background: rgba(166, 187, 222, 0.08);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 1px;
  }
`;

const Content = styled(DialogContent)`
  && {
    padding: clamp(1rem, 4vw, 2.5rem);
    overflow-y: auto;
  }
`;

const Intro = styled.header`
  display: grid;
  gap: 0.45rem;
  margin-bottom: clamp(1.25rem, 3vw, 1.75rem);
`;

const Category = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.primary};
  font-size: 0.875rem;
  font-weight: 650;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

const Title = styled.h2`
  margin: 0;
  color: ${({ theme }) => theme.text_primary};
  font-family: var(--font-display, system-ui, sans-serif);
  font-size: clamp(2.5rem, 7vw, 4.5rem);
  font-weight: 650;
  line-height: 0.98;
  letter-spacing: -0.06em;
`;

const Date = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 0.875rem;
`;

const Description = styled.p`
  max-width: 65ch;
  margin: 1.4rem 0;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 1rem;
  line-height: 1.7;
`;

const Image = styled.img`
  display: block;
  width: 100%;
  max-height: 24rem;
  object-fit: contain;
  background: #0c1220;
  border: 1px solid rgba(166, 187, 222, 0.17);
  border-radius: 0.65rem;
`;

const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Tag = styled.li`
  padding: 0.35rem 0.55rem;
  border: 1px solid rgba(162, 169, 255, 0.25);
  border-radius: 0.4rem;
  background: rgba(162, 169, 255, 0.07);
  color: #c1c7ff;
  font-size: 0.875rem;
`;

const MemberList = styled.ul`
  display: grid;
  gap: 0.5rem;
  margin: 0.65rem 0 0;
  padding: 0;
  list-style: none;
`;

const Team = styled.section`
  margin-top: 1.5rem;

  h3 {
    font-size: 1.15rem;
  }
`;

const Member = styled.li`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  color: ${({ theme }) => theme.text_secondary};

  img {
    width: 2.35rem;
    height: 2.35rem;
    border-radius: 50%;
    object-fit: cover;
  }

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 2.5rem;
    min-height: 2.5rem;
    color: ${({ theme }) => theme.text_primary};
  }

  a:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(166, 187, 222, 0.14);
`;

const Action = styled.a`
  display: inline-flex;
  min-height: 2.75rem;
  justify-content: center;
  align-items: center;
  gap: 0.55rem;
  padding: 0.5rem 0.95rem;
  border: 1px solid ${({ $primary, theme }) => ($primary ? theme.primary : 'rgba(166, 187, 222, 0.28)')};
  border-radius: 0.55rem;
  background: ${({ $primary, theme }) => ($primary ? theme.primary : 'transparent')};
  color: ${({ $primary, theme }) => ($primary ? '#091318' : theme.text_primary)};
  font-size: 0.9375rem;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    filter: brightness(1.1);
    border-color: ${({ theme }) => theme.primary};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.text_primary};
    outline-offset: 3px;
  }
`;

const ProjectDetails = ({ openModal, setOpenModal, motionEnabled = true }) => {
  const contentRef = useRef(null);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const project = openModal?.project;

  useLayoutEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  if (!openModal?.state || !project) {
    return null;
  }

  const projectList = openModal.projects ?? projects;
  const position = projectList.findIndex(({ id }) => id === project.id);
  const canNavigate = position !== -1 && projectList.length > 1;

  const close = () => setOpenModal({ state: false, project: null });
  const move = (direction) => {
    const next = (position + direction + projectList.length) % projectList.length;
    setOpenModal({ ...openModal, project: projectList[next] });
  };

  return (
    <ProjectDialog
      open
      onClose={close}
      aria-labelledby="project-details-title"
      transitionDuration={motionEnabled && !reduceMotion ? 200 : 0}
    >
      <Controls>
        <Position>
          {canNavigate ? `Project ${position + 1} of ${projectList.length}` : 'Project details'}
        </Position>
        <ControlGroup>
          {canNavigate && (
            <>
              <Control type="button" aria-label="Previous project" onClick={() => move(-1)}>
                Previous
              </Control>
              <Control type="button" aria-label="Next project" onClick={() => move(1)}>
                Next
              </Control>
            </>
          )}
          <Control type="button" aria-label="Close project details" onClick={close}>
            <CloseRounded fontSize="small" />
          </Control>
        </ControlGroup>
      </Controls>

      <Content ref={contentRef}>
        <Intro>
          {project.categories && <Category>{project.categories.join(' / ')}</Category>}
          <Title id="project-details-title" aria-live="polite">{project.title}</Title>
          {project.date && <Date>{project.date}</Date>}
        </Intro>

        <Image src={project.image} alt={`${project.title} project preview`} />
        <Description>{project.description}</Description>

        {project.tags?.length > 0 && (
          <Tags aria-label="Project technologies">
            {project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
          </Tags>
        )}

        {project.member?.length > 0 && (
          <Team aria-labelledby="project-team-title">
            <h3 id="project-team-title">Team</h3>
            <MemberList>
              {project.member.map((member) => (
                <Member key={member.name}>
                  {member.img && <img src={member.img} alt="" />}
                  <span>{member.name}</span>
                  {member.github && (
                    <a href={member.github} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on GitHub`}>
                      <GitHub fontSize="small" />
                    </a>
                  )}
                  {member.linkedin && (
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`}>
                      <LinkedIn fontSize="small" />
                    </a>
                  )}
                </Member>
              ))}
            </MemberList>
          </Team>
        )}

        {(project.github || project.webapp) && (
          <Actions>
            {project.webapp && (
              <Action $primary href={project.webapp} target="_blank" rel="noopener noreferrer">
                View Live App
              </Action>
            )}
            {project.github && (
              <Action href={project.github} target="_blank" rel="noopener noreferrer">
                <GitHub fontSize="small" aria-hidden="true" />
                View Code
              </Action>
            )}
          </Actions>
        )}
      </Content>
    </ProjectDialog>
  );
};

export default ProjectDetails;
