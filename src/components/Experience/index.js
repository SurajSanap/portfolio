import styled, { keyframes } from 'styled-components';
import ExperienceCard from '../Cards/ExperienceCard';
import { experiences } from '../../data/constants';
import {
  Section,
  SectionHeading,
  SectionSplit,
  SectionTitle,
} from '../SectionLayout';

const drawTrace = keyframes`
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
`;

const lightNode = keyframes`
  from { box-shadow: 0 0 0 3px var(--background); }
  to { box-shadow: 0 0 0 3px var(--background), 0 0 17px 2px #70f6cf6e; }
`;

const Roles = styled.ol`
  --trace-inset: clamp(1.25rem, 3vw, 2.75rem);

  position: relative;
  display: grid;
  min-width: 0;
  padding-inline-start: var(--trace-inset);
  list-style: none;

  &::before, &::after {
    position: absolute;
    inset-block: 0;
    inset-inline-start: 3px;
    width: 1px;
    content: '';
    pointer-events: none;
  }

  &::before {
    background: var(--line);
  }

  &::after {
    background: linear-gradient(var(--mint), var(--iris));
    transform-origin: top;
  }

  > li {
    position: relative;
    min-width: 0;
    border-top: 1px solid rgba(170, 185, 221, 0.2);
  }

  > li::before {
    position: absolute;
    z-index: 1;
    inset-block-start: calc(clamp(1.45rem, 3vw, 2.25rem) + 7px);
    inset-inline-start: calc(-1 * var(--trace-inset));
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--mint);
    box-shadow: 0 0 0 3px var(--background);
    content: '';
  }

  > li:last-child {
    border-bottom: 1px solid rgba(170, 185, 221, 0.2);
  }

  @supports (animation-timeline: view()) and (animation-range: entry 0% exit 0%) {
    @media (prefers-reduced-motion: no-preference) {
      view-timeline: --experience-trace block 0px 23%;

      &::after {
        animation: ${drawTrace} 1ms linear both;
        animation-timeline: --experience-trace;
        animation-range: entry 0% exit 0%;
      }

      > li {
        view-timeline-name: --experience-role;
      }

      > li::before {
        animation: ${lightNode} 1ms linear both;
        animation-timeline: --experience-role;
        animation-range: entry 3% entry 55%;
      }
    }
  }
`;

const Experience = () => (
  <Section id="experience" aria-labelledby="experience-title">
    <SectionSplit>
      <SectionHeading>
        <SectionTitle id="experience-title">Experience</SectionTitle>
      </SectionHeading>
      <Roles role="list">
        {experiences.map((experience) => (
          <li key={experience.id}>
            <ExperienceCard experience={experience} />
          </li>
        ))}
      </Roles>
    </SectionSplit>
  </Section>
);

export default Experience;
