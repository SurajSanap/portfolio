import CloseRounded from '@mui/icons-material/CloseRounded';
import GitHub from '@mui/icons-material/GitHub';
import LinkedIn from '@mui/icons-material/LinkedIn';
import { Dialog, DialogContent, useMediaQuery } from '@mui/material';
import React, { useLayoutEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { projects } from '../../data/constants';

const revealArtwork = keyframes`
  from { opacity: 0.55; transform: scale(1.028); }
  to { opacity: 1; transform: scale(1); }
`;

const passLight = keyframes`
  0% { opacity: 0; transform: translateX(-145%) skewX(-18deg); }
  25% { opacity: 0.45; }
  70% { opacity: 0.31; }
  100% { opacity: 0; transform: translateX(300%) skewX(-18deg); }
`;

const ProjectDialog = styled(Dialog)`
  && .MuiBackdrop-root {
    background: color-mix(in srgb, var(--background) 74%, transparent);
    backdrop-filter: blur(8px);
  }

  && .MuiDialog-paper {
    width: min(100% - 1.5rem, 52rem);
    max-width: none;
    max-height: calc(100% - 1.5rem);
    margin: 0.75rem;
    border: 1px solid transparent;
    border-radius: clamp(1rem, 3vw, 1.5rem);
    background:
      radial-gradient(ellipse at 20% 5%, color-mix(in srgb, var(--coral) 11%, transparent), transparent 55%) padding-box,
      radial-gradient(ellipse at 96% 24%, color-mix(in srgb, var(--orchid) 9%, transparent), transparent 60%) padding-box,
      linear-gradient(var(--surface), var(--surface)) padding-box,
      var(--spectrum) border-box;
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
  border-bottom: 1px solid var(--line);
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
    border-color: color-mix(in srgb, var(--orchid) 29%, transparent);
    background: color-mix(in srgb, var(--orchid) 8%, transparent);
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
  color: var(--gold);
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

const Artwork = styled.div`
  position: relative;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--orchid) 21%, transparent);
  border-radius: 0.65rem;
  background:
    radial-gradient(ellipse at 8% 0%, color-mix(in srgb, var(--coral) 19%, transparent), transparent 46%),
    radial-gradient(ellipse at 80% 100%, color-mix(in srgb, var(--mint) 16%, transparent), transparent 60%),
    var(--layer);

  img {
    display: block;
    width: 100%;
    max-height: 24rem;
    object-fit: contain;
  }

  &::after {
    position: absolute;
    inset: 0 auto 0 0;
    width: 42%;
    background: var(--spectrum-flare);
    content: '';
    opacity: 0;
    pointer-events: none;
  }

  @media (prefers-reduced-motion: no-preference) {
    html:not([data-motion='off']) &[data-motion-enabled] img {
      animation: ${revealArtwork} 390ms ease-out both;
    }

    html:not([data-motion='off']) &[data-motion-enabled]::after {
      animation: ${passLight} 580ms cubic-bezier(0.2, 0.75, 0.28, 1) both;
    }
  }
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
  border: 1px solid color-mix(in srgb, var(--orchid) 24%, transparent);
  border-radius: 0.4rem;
  background: color-mix(in srgb, var(--orchid) 7%, transparent);
  color: var(--orchid);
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
  border-top: 1px solid var(--line);
`;

const Action = styled.a`
  display: inline-flex;
  min-height: 2.75rem;
  justify-content: center;
  align-items: center;
  gap: 0.55rem;
  padding: 0.5rem 0.95rem;
  border: 1px solid ${({ $primary }) => ($primary ? 'transparent' : 'var(--line)')};
  border-radius: 0.55rem;
  background: ${({ $primary }) => ($primary ? 'linear-gradient(105deg, var(--coral), var(--gold))' : 'transparent')};
  color: ${({ $primary, theme }) => ($primary ? 'var(--background)' : theme.text_primary)};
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

        <Artwork key={project.id} data-motion-enabled={motionEnabled && !reduceMotion ? '' : undefined}>
          <img src={project.image} alt={`${project.title} project preview`} />
        </Artwork>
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
