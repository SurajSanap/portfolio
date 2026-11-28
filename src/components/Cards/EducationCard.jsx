import styled from 'styled-components';

const Card = styled.article`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: start;
  gap: 0.7rem 1.5rem;
  padding: clamp(1rem, 3vw, 1.55rem);
  border: 1px solid rgba(170, 185, 221, 0.15);
  border-radius: 0.8rem;
  background: ${({ theme }) => theme.card};

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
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

const Meta = styled.div`
  display: grid;
  justify-items: end;
  gap: 0.3rem;
  font-size: 0.875rem;
  line-height: 1.4;

  @media (max-width: 540px) {
    grid-template-columns: repeat(2, auto);
    justify-content: start;
    justify-items: start;
    gap: 0.75rem;
  }
`;

const DateRange = styled.p`
  color: ${({ theme }) => theme.text_secondary};
`;

const Grade = styled.p`
  color: #a2a9ff;
  font-weight: 700;
`;

const EducationCard = ({ education }) => (
  <Card>
    <div>
      <Degree>{education.degree}</Degree>
      <School>{education.school}</School>
      {education.desc && <Description>{education.desc}</Description>}
    </div>
    <Meta>
      <DateRange>{education.date}</DateRange>
      <Grade>{education.grade}</Grade>
    </Meta>
  </Card>
);

export default EducationCard;
