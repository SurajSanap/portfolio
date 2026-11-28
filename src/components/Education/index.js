import styled from 'styled-components';
import { education } from '../../data/constants';
import EducationCard from '../Cards/EducationCard';
import {
  Section,
  SectionHeading,
  SectionSplit,
  SectionTitle,
} from '../SectionLayout';

const Credentials = styled.ol`
  display: grid;
  min-width: 0;
  gap: 0.7rem;
  list-style: none;
`;

const Education = () => (
  <Section id="education" aria-labelledby="education-title">
    <SectionSplit>
      <SectionHeading>
        <SectionTitle id="education-title">Education</SectionTitle>
      </SectionHeading>
      <Credentials role="list">
        {education.map((educationItem) => (
          <li key={educationItem.id}>
            <EducationCard education={educationItem} />
          </li>
        ))}
      </Credentials>
    </SectionSplit>
  </Section>
);

export default Education;
