import styled from 'styled-components';
import { education } from '../../data/constants';
import EducationCard from '../Cards/EducationCard';
import { DepthFrame } from '../Cards/DepthCard';
import {
  Section,
  SectionHeading,
  SectionSplit,
  SectionTitle,
} from '../SectionLayout';

const EducationSection = styled(Section)`
  background: radial-gradient(
    ellipse at 70% 35%, color-mix(in srgb, var(--orchid) 8%, transparent), transparent 59%
  );

  [data-theme='default'] & {
    background: var(--background);
  }
`;

const Credentials = styled.ol`
  display: grid;
  min-width: 0;
  gap: 1.25rem;
  list-style: none;

  > :nth-child(1) { --card-accent: var(--gold); }
  > :nth-child(2) { --card-accent: var(--orchid); }
  > :nth-child(3) { --card-accent: var(--mint); }
`;

const Education = () => (
  <EducationSection id="education" aria-labelledby="education-title">
    <SectionSplit>
      <SectionHeading>
        <SectionTitle id="education-title">Education</SectionTitle>
      </SectionHeading>
      <Credentials role="list">
        {education.map((educationItem) => (
          <DepthFrame as="li" key={educationItem.id}>
            <EducationCard education={educationItem} />
          </DepthFrame>
        ))}
      </Credentials>
    </SectionSplit>
  </EducationSection>
);

export default Education;
