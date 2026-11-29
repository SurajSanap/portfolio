import styled from 'styled-components';
import CodeOutlined from '@mui/icons-material/CodeOutlined';
import InsightsOutlined from '@mui/icons-material/InsightsOutlined';
import LayersOutlined from '@mui/icons-material/LayersOutlined';
import { skills } from '../../data/constants';
import { DepthFrame, DepthSurface } from '../Cards/DepthCard';
import {
  Section,
  SectionHeading,
  SectionInner,
  SectionSummary,
  SectionTitle,
} from '../SectionLayout';

const categoryIcons = {
  'Programming Languages and Frameworks': CodeOutlined,
  'Data Science Expertise': InsightsOutlined,
  'Tools and Technologies': LayersOutlined,
};

const SkillsSection = styled(Section)`
  border-block: 1px solid color-mix(in srgb, var(--orchid) 13%, transparent);
  background:
    radial-gradient(ellipse at 0 16%, color-mix(in srgb, var(--coral) 7%, transparent), transparent 49%),
    radial-gradient(ellipse at 100% 84%, color-mix(in srgb, var(--mint) 7%, transparent), transparent 55%),
    ${({ theme }) => theme.bgLight};

  [data-theme='default'] & {
    border-color: var(--line);
    background: var(--layer);
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  margin-top: clamp(1.75rem, 4vw, 3.1rem);

  > :nth-child(1) { --card-accent: var(--coral); }
  > :nth-child(2) { --card-accent: var(--orchid); }
  > :nth-child(3) { --card-accent: var(--mint); }

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const Category = styled(DepthSurface)`
  display: grid;
  grid-template-rows: auto 1fr auto;
  align-content: start;
  justify-items: start;
  gap: 1rem;
  padding: clamp(1.25rem, 3vw, 2rem);
`;

const IconTile = styled.span`
  display: grid;
  width: 3.2rem;
  height: 3.2rem;
  place-items: center;
  border: 1px solid color-mix(in srgb, var(--card-accent) 32%, transparent);
  border-radius: 0.75rem;
  background: linear-gradient(145deg, color-mix(in srgb, var(--card-accent) 23%, var(--raised)), var(--surface));
  box-shadow: 0 3px 0 var(--line), inset 0 1px 0 #fff2;
  color: var(--card-accent);

  [data-theme='default'] & {
    border-color: var(--line);
    background: color-mix(in srgb, var(--card-accent) 8%, var(--surface));
    box-shadow: none;
  }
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
    padding: 0.38rem 0.68rem;
    border: 1px solid var(--line);
    border-radius: 0.5rem;
    background: color-mix(in srgb, var(--card-accent) 6%, var(--surface));
    box-shadow: inset 0 1px 0 #fff1;
    color: var(--foreground);
    font-size: 0.875rem;
    line-height: 1.4;
  }
`;

const Skills = () => (
  <SkillsSection id="skills" aria-labelledby="skills-title">
    <SectionInner>
      <SectionHeading>
        <SectionTitle id="skills-title">Skills</SectionTitle>
        <SectionSummary>Tools and techniques I use for data pipelines, analysis, and machine learning, with software development to support those workflows.</SectionSummary>
      </SectionHeading>
      <Grid>
        {skills.map(({ title, skills: items }) => {
          const Icon = categoryIcons[title] || LayersOutlined;

          return (
            <DepthFrame key={title}>
              <Category>
                <IconTile aria-hidden="true" data-card-layer>
                  <Icon fontSize="small" />
                </IconTile>
                <CategoryTitle data-card-layer>{title}</CategoryTitle>
                <Stack role="list" data-card-layer>
                  {items.map(({ name }) => (
                    <li key={name}>{name}</li>
                  ))}
                </Stack>
              </Category>
            </DepthFrame>
          );
        })}
      </Grid>
    </SectionInner>
  </SkillsSection>
);

export default Skills;
