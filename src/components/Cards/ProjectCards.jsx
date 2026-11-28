import AddRounded from '@mui/icons-material/AddRounded';
import React from 'react';
import styled, { keyframes } from 'styled-components';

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

const Artwork = styled.span`
  display: block;
  aspect-ratio: 1.95;
  overflow: hidden;
  background-color: #141b2a;
  border-bottom: 1px solid rgba(166, 187, 222, 0.14);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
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
  border: 1px solid rgba(166, 187, 222, 0.22);
  border-radius: 50%;
  color: ${({ theme }) => theme.primary};
  flex: none;
  transition: background-color 180ms ease, color 180ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Card = styled.button`
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  padding: 0;
  border: 1px solid rgba(166, 187, 222, 0.17);
  border-radius: 1.15rem;
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text_primary};
  font: inherit;
  text-align: left;
  cursor: pointer;
  animation: ${enter} 320ms ease both;
  animation-delay: ${({ $order }) => Math.min($order, 5) * 35}ms;
  transition: border-color 180ms ease, background-color 180ms ease;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 4px;
  }

  @media (hover: hover) {
    &:hover {
      border-color: rgba(112, 246, 207, 0.55);
    }

    &:hover ${Action} {
      color: #091318;
      background: ${({ theme }) => theme.primary};
    }
  }

  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    html:not([data-motion='off']) &:hover ${Artwork} img {
      transform: scale(1.04);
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
  color: var(--project-accent, #a2a9ff);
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
  border: 1px solid rgba(166, 187, 222, 0.14);
  border-radius: 0.35rem;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 0.8125rem;
  line-height: 1.3;
`;

const FeaturedCard = styled(Card)`
  --project-accent: ${({ theme }) => theme.primary};
  background: linear-gradient(135deg, #131d2a, #101522 65%);
  border-color: rgba(162, 169, 255, 0.27);

  ${Artwork} {
    position: relative;
    display: grid;
    align-content: center;
    padding: clamp(0.85rem, 2.7vw, 2rem);
    background-color: #19233b;
    background-image:
      linear-gradient(rgba(162, 169, 255, 0.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(162, 169, 255, 0.08) 1px, transparent 1px),
      radial-gradient(ellipse at 42% 42%, #364471, #182137 75%);
    background-size: 30px 30px, 30px 30px, auto;
    aspect-ratio: auto;
  }

  ${Artwork} img {
    height: auto;
    border-radius: 0.55rem;
    border: 1px solid rgba(203, 214, 255, 0.32);
    box-shadow: 0 1.4rem 3rem rgba(0, 0, 0, 0.42);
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
      border-left: 1px solid rgba(166, 187, 222, 0.14);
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
        <img src={project.image} alt="" loading="lazy" decoding="async" />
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
