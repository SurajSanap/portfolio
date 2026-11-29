import AddRounded from '@mui/icons-material/AddRounded';
import React from 'react';
import styled, { keyframes } from 'styled-components';
import ProjectThumbnail from '../Projects/ProjectThumbnail';

const enter = keyframes`
  from {
    opacity: 0;
    transform: translateY(0.6rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const sweepArtwork = keyframes`
  0% { opacity: 0; transform: translateX(-155%) skewX(-18deg); }
  25% { opacity: 0.46; }
  78% { opacity: 0.32; }
  100% { opacity: 0; transform: translateX(280%) skewX(-18deg); }
`;

const Artwork = styled.span`
  position: relative;
  display: block;
  aspect-ratio: 2.65;
  overflow: hidden;
  background-color: var(--surface);
  border-bottom: 1px solid var(--line);

  &::after {
    position: absolute;
    z-index: 1;
    inset: 0 auto 0 0;
    width: 45%;
    background: var(--spectrum-flare);
    content: '';
    opacity: 0;
    pointer-events: none;
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    transition: transform 420ms cubic-bezier(0.21, 0.61, 0.35, 1);
  }

  @media (prefers-reduced-motion: reduce) {
    img {
      transition: none;
    }
  }
`;

const Action = styled.span`
  display: inline-flex;
  width: 2.55rem;
  height: 2.55rem;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: ${({ theme }) => theme.primary};
  flex: none;
  transition: background-color 180ms ease, color 180ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Card = styled.button`
  --project-fill: linear-gradient(135deg, var(--surface), var(--surface));
  --project-edge: linear-gradient(
    145deg,
    color-mix(in srgb, var(--gold) 26%, transparent),
    var(--line) 45%,
    color-mix(in srgb, var(--orchid) 20%, transparent) 74%,
    color-mix(in srgb, var(--mint) 24%, transparent)
  );

  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 1.15rem;
  background: var(--project-fill) padding-box, var(--project-edge) border-box;
  color: ${({ theme }) => theme.text_primary};
  font: inherit;
  text-align: left;
  cursor: pointer;
  animation: ${enter} 320ms ease both;
  animation-delay: ${({ $order }) => Math.min($order, 5) * 35}ms;

  [data-theme='default'] & {
    --project-edge: linear-gradient(var(--line), var(--line));
    box-shadow: var(--shadow-soft);

    &:focus-visible {
      --project-edge: linear-gradient(var(--orchid), var(--orchid));
    }

    @media (hover: hover) {
      &:hover {
        --project-edge: linear-gradient(var(--orchid), var(--orchid));
        box-shadow: var(--shadow-raised);
      }
    }
  }

  &:focus-visible {
    --project-edge: var(--spectrum);
    outline: 2px solid var(--gold);
    outline-offset: 4px;
  }

  @media (hover: hover) {
    &:hover {
      --project-edge: var(--spectrum);
    }

    &:hover ${Action} {
      color: var(--background);
      background: var(--gold);
    }
  }

  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    html:not([data-motion='off']) &:hover ${Artwork} img {
      transform: scale(1.04);
    }

    html:not([data-motion='off']) &:hover ${Artwork}::after {
      animation: ${sweepArtwork} 720ms cubic-bezier(0.2, 0.75, 0.28, 1);
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    html:not([data-motion='off']) &:focus-visible ${Artwork}::after {
      animation: ${sweepArtwork} 720ms cubic-bezier(0.2, 0.75, 0.28, 1);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`;

const Content = styled.span`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.85rem;
  padding: clamp(1rem, 2.5vw, 1.5rem);
`;

const Category = styled.span`
  color: var(--project-accent, var(--orchid));
  font-size: 0.875rem;
  font-weight: 650;
  letter-spacing: 0.075em;
  text-transform: uppercase;
`;

const Details = styled.span`
  display: grid;
  gap: 0.5rem;
`;

const Title = styled.span`
  font-family: var(--font-display, system-ui, sans-serif);
  color: ${({ theme }) => theme.text_primary};
  font-size: clamp(1.45rem, 2.9vw, 2.15rem);
  font-weight: 650;
  line-height: 1.1;
  letter-spacing: -0.045em;
`;

const Description = styled.span`
  display: -webkit-box;
  overflow: hidden;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 1rem;
  line-height: 1.55;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
`;

const CardFooter = styled.span`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  margin-top: auto;
  padding-top: 0.3rem;
`;

const Tags = styled.span`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
`;

const Tag = styled.span`
  padding: 0.23rem 0.46rem;
  border: 1px solid var(--line);
  border-radius: 0.35rem;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 0.8125rem;
  line-height: 1.3;

  [data-theme='default'] & {
    background: var(--layer);
  }
`;

const FeaturedCard = styled(Card)`
  --project-accent: var(--gold);
  --project-fill: linear-gradient(135deg, color-mix(in srgb, var(--coral) 11%, var(--layer)), var(--surface) 62%);

  ${Artwork} {
    display: grid;
    align-content: center;
    padding: clamp(0.85rem, 2.7vw, 2rem);
    background-color: var(--layer);
    background-image:
      linear-gradient(color-mix(in srgb, var(--foreground) 8%, transparent) 1px, transparent 1px),
      linear-gradient(90deg, color-mix(in srgb, var(--foreground) 8%, transparent) 1px, transparent 1px),
      radial-gradient(ellipse at 10% 8%, color-mix(in srgb, var(--coral) 30%, transparent), transparent 65%),
      radial-gradient(ellipse at 88% 16%, color-mix(in srgb, var(--orchid) 29%, transparent), transparent 59%),
      radial-gradient(ellipse at 62% 100%, color-mix(in srgb, var(--mint) 21%, transparent), transparent 65%),
      radial-gradient(ellipse at 48% 55%, color-mix(in srgb, var(--gold) 20%, transparent), transparent 74%);
    background-size: 30px 30px, 30px 30px, auto, auto, auto, auto;
    aspect-ratio: auto;
  }

  ${Artwork} img {
    height: auto;
    border-radius: 0.55rem;
    border: 1px solid color-mix(in srgb, var(--foreground) 29%, transparent);
    box-shadow: 0 1.4rem 3rem rgba(0, 0, 0, 0.42);
  }

  [data-theme='default'] & {
    --project-fill: linear-gradient(145deg, var(--layer), var(--surface) 58%);

    ${Artwork} {
      background-color: var(--raised);
      background-image: radial-gradient(ellipse at 70% 0%, var(--surface), transparent 78%);
    }

    ${Artwork} img {
      border-color: var(--line);
      box-shadow: var(--shadow-raised);
    }
  }

  ${Description} {
    -webkit-line-clamp: unset;
  }

  ${Content} {
    padding: clamp(1.25rem, 3.6vw, 3rem);
  }

  ${Title} {
    font-size: clamp(2.3rem, 5.5vw, 4.3rem);
  }

  @media (min-width: 861px) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr);

    ${Artwork} {
      grid-column: 2;
      grid-row: 1;
      border-bottom: 0;
      border-inline-start: 1px solid var(--line);
    }

    ${Content} {
      grid-column: 1;
      grid-row: 1;
    }
  }
`;

const ProjectCard = ({ project, featured, order, onOpen }) => {
  const Component = featured ? FeaturedCard : Card;

  return (
    <Component
      type="button"
      data-featured={featured ? '' : undefined}
      $order={order}
      aria-label={`View ${project.title} project details`}
      onClick={onOpen}
    >
      <Artwork>
        <ProjectThumbnail project={project} />
      </Artwork>
      <Content>
        <Category>{project.categories?.[0]}</Category>
        <Details>
          <Title>{project.title}</Title>
          <Description>{project.description}</Description>
        </Details>
        <CardFooter>
          <Tags>
            {project.tags?.slice(0, 3).map((tag) => <Tag key={tag}>{tag}</Tag>)}
          </Tags>
          <Action aria-hidden="true"><AddRounded fontSize="small" /></Action>
        </CardFooter>
      </Content>
    </Component>
  );
};

export default ProjectCard;
