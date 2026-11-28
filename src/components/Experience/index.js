import styled from 'styled-components';
import ExperienceCard from '../Cards/ExperienceCard';
import { experiences } from '../../data/constants';
import {
  Section,
  SectionHeading,
  SectionSplit,
  SectionTitle,
} from '../SectionLayout';

const Roles = styled.ol`
  display: grid;
  min-width: 0;
  list-style: none;

  > li {
    min-width: 0;
    border-top: 1px solid rgba(170, 185, 221, 0.2);
  }

  > li:last-child {
    border-bottom: 1px solid rgba(170, 185, 221, 0.2);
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
