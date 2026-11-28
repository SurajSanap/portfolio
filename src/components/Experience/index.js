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
  from { scale: 0.8; box-shadow: 0 0 0 3px var(--background); }
  54% { scale: 1.45; box-shadow: 0 0 0 3px var(--background), 0 0 18px 2px var(--role-accent); }
  to { scale: 1; box-shadow: 0 0 0 3px var(--background), 0 0 10px var(--role-accent); }
`;

const sweepDivider = keyframes`
  from { background-position: 100% center; opacity: 0; }
  22% { opacity: 0.75; }
  64% { opacity: 0.55; }
  to { background-position: 0% center; opacity: 0; }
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
    inset-inline-start: 2.5px;
    width: 2px;
    content: '';
    pointer-events: none;
  }

  &::before {
    background: var(--line);
  }

  &::after {
    background: linear-gradient(var(--coral), var(--gold), var(--orchid), var(--mint));
    border-radius: 2px;
    transform-origin: top;
  }

  > li {
    --role-accent: var(--gold);
    position: relative;
    min-width: 0;
    border-top: 1px solid var(--line);
  }

  > li:nth-child(3n + 2) { --role-accent: var(--orchid); }
  > li:nth-child(3n + 3) { --role-accent: var(--mint); }

  > li::before {
    position: absolute;
    z-index: 1;
    inset-block-start: calc(clamp(1.45rem, 3vw, 2.25rem) + 7px);
    inset-inline-start: calc(-1 * var(--trace-inset));
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--role-accent);
    box-shadow: 0 0 0 3px var(--background);
    content: '';
  }

  > li:last-child {
    border-bottom: 1px solid var(--line);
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

      > li::after {
        position: absolute;
        inset: -1px 0 auto;
        height: 2px;
        background: linear-gradient(
          90deg, transparent 37%, var(--coral) 44%, var(--role-accent) 50%, var(--mint) 56%, transparent 63%
        ) 100% center / 240% 100% no-repeat;
        opacity: 0;
        pointer-events: none;
        content: '';
        animation: ${sweepDivider} 1ms linear both;
        animation-timeline: --experience-role;
        animation-range: entry 1% cover 34%;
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
