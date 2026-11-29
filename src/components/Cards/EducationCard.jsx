import styled from 'styled-components';
import SchoolOutlined from '@mui/icons-material/SchoolOutlined';
import { DepthSurface } from './DepthCard';

const Card = styled(DepthSurface)`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  grid-template-areas: 'icon details date';
  align-items: start;
  gap: 0.7rem clamp(0.75rem, 2vw, 1.35rem);
  padding: clamp(1rem, 3vw, 1.55rem);

  @media (max-width: 640px) {
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-areas: 'icon details' 'icon date';
  }
`;

const IconTile = styled.span`
  grid-area: icon;
  display: grid;
  place-items: center;
  width: clamp(2.55rem, 5vw, 3.3rem);
  aspect-ratio: 1;
  border: 1px solid color-mix(in srgb, var(--card-accent) 30%, var(--line));
  border-radius: 0.7rem;
  color: var(--card-accent);
  background: linear-gradient(145deg, color-mix(in srgb, var(--card-accent) 22%, var(--raised)), var(--surface));
  box-shadow: 0 3px 0 var(--line), inset 0 1px 0 #fff2;

  [data-theme='default'] & {
    border-color: var(--line);
    background: color-mix(in srgb, var(--card-accent) 8%, var(--surface));
    box-shadow: none;
  }
`;

const Details = styled.div`
  grid-area: details;
  min-width: 0;
`;

const Degree = styled.h3`
  color: ${({ theme }) => theme.text_primary};
  font-size: 1.15rem;
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.25;
`;

const School = styled.p`
  margin-top: 0.35rem;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.55;
`;

const Description = styled.p`
  margin-top: 0.35rem;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 0.9375rem;
  line-height: 1.55;
`;

const DateRange = styled.p`
  grid-area: date;
  justify-self: start;
  padding: 0.28rem 0.55rem;
  border: 1px solid color-mix(in srgb, var(--card-accent) 26%, var(--line));
  border-radius: 0.45rem;
  background: color-mix(in srgb, var(--card-accent) 8%, var(--surface));
  color: var(--card-accent);
  font-size: 0.875rem;
  font-weight: 700;
  line-height: 1.4;
`;

const EducationCard = ({ education }) => (
  <Card>
    <IconTile aria-hidden="true" data-card-layer>
      <SchoolOutlined fontSize="small" />
    </IconTile>
    <Details data-card-layer>
      <Degree>{education.degree}</Degree>
      <School>{education.school}</School>
      {education.desc && <Description>{education.desc}</Description>}
    </Details>
    <DateRange data-card-layer>{education.date}</DateRange>
  </Card>
);

export default EducationCard;
