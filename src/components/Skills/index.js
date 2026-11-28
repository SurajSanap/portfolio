import styled from 'styled-components';
import CodeOutlined from '@mui/icons-material/CodeOutlined';
import InsightsOutlined from '@mui/icons-material/InsightsOutlined';
import LayersOutlined from '@mui/icons-material/LayersOutlined';
import { skills } from '../../data/constants';
import {
  Section,
  SectionHeading,
  SectionInner,
  SectionTitle,
} from '../SectionLayout';

const categoryIcons = {
  'Programming Languages and Frameworks': CodeOutlined,
  'Data Science Expertise': InsightsOutlined,
  'Tools and Technologies': LayersOutlined,
};

const SkillsSection = styled(Section)`
  border-block: 1px solid rgba(170, 185, 221, 0.11);
  background: ${({ theme }) => theme.bgLight};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: clamp(1.75rem, 4vw, 3.1rem);

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const Category = styled.article`
  --category-accent: ${({ theme }) => theme.primary};
  display: grid;
  grid-template-rows: auto 1fr auto;
  align-content: start;
  justify-items: start;
  gap: 1rem;
  min-width: 0;
  padding: clamp(1.25rem, 3vw, 2rem);
  border: 1px solid rgba(170, 185, 221, 0.16);
  border-radius: 0.95rem;
  background: ${({ theme }) => theme.card};
  transition: border-color 220ms ease, transform 220ms ease;

  &:nth-child(2) {
    --category-accent: #a2a9ff;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      border-color: var(--category-accent);
    }
  }

  @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    html:not([data-motion='off']) &:hover {
      transform: translateY(-4px);
    }
  }
`;

const IconTile = styled.span`
  display: grid;
  width: 2.75rem;
  height: 2.75rem;
  place-items: center;
  border: 1px solid color-mix(in srgb, var(--category-accent) 28%, transparent);
  border-radius: 0.6rem;
  background: color-mix(in srgb, var(--category-accent) 10%, transparent);
  color: var(--category-accent);
`;

const CategoryTitle = styled.h3`
  max-width: 19ch;
  color: ${({ theme }) => theme.text_primary};
  font-size: clamp(1.2rem, 2vw, 1.55rem);
  font-weight: 600;
  letter-spacing: -0.045em;
  line-height: 1.15;
`;

const Stack = styled.ul`
  display: flex;
  flex-wrap: wrap;
  align-content: start;
  gap: 0.45rem;
  list-style: none;

  li {
    padding: 0.35rem 0.65rem;
    border: 1px solid rgba(170, 185, 221, 0.14);
    border-radius: 0.4rem;
    color: ${({ theme }) => theme.text_secondary};
    font-size: 0.875rem;
    line-height: 1.4;
  }
`;

const Skills = () => (
  <SkillsSection id="skills" aria-labelledby="skills-title">
    <SectionInner>
      <SectionHeading>
        <SectionTitle id="skills-title">Skills</SectionTitle>
      </SectionHeading>
      <Grid>
        {skills.map(({ title, skills: items }) => {
          const Icon = categoryIcons[title] || LayersOutlined;

          return (
            <Category key={title}>
              <IconTile aria-hidden="true">
                <Icon fontSize="small" />
              </IconTile>
              <CategoryTitle>{title}</CategoryTitle>
              <Stack role="list">
                {items.map(({ name }) => (
                  <li key={name}>{name}</li>
                ))}
              </Stack>
            </Category>
          );
        })}
      </Grid>
    </SectionInner>
  </SkillsSection>
);

export default Skills;
