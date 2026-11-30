import styled from 'styled-components';

const Card = styled.article`
  display: grid;
  grid-template-columns: 10rem minmax(0, 1fr);
  gap: 1rem clamp(1.25rem, 2.6vw, 2.5rem);
  padding-block: clamp(1.45rem, 3vw, 2.25rem);

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
    gap: 0.7rem;
  }
`;

const DateRange = styled.p`
  align-self: start;
  color: var(--role-accent, ${({ theme }) => theme.primary});
  font-size: 0.875rem;
  font-weight: 700;
  line-height: 1.6;
`;

const Role = styled.h3`
  color: ${({ theme }) => theme.text_primary};
  font-size: clamp(1.3rem, 2.7vw, 1.85rem);
  font-weight: 600;
  letter-spacing: -0.045em;
  line-height: 1.15;
`;

const Company = styled.p`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.35rem;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 0.9375rem;

  img {
    flex: none;
    border-radius: 0.3rem;
  }
`;

const Points = styled.ul`
  display: grid;
  gap: 0.55rem;
  margin-block: 1.1rem;
  padding-inline-start: 1.15rem;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.65;

  li::marker {
    color: ${({ theme }) => theme.primary};
  }
`;

const Skills = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 1rem;
  list-style: none;

  li {
    padding: 0.3rem 0.65rem;
    border: 1px solid color-mix(in srgb, var(--orchid) 21%, transparent);
    border-radius: 0.35rem;
    background: color-mix(in srgb, var(--orchid) 6%, transparent);
    color: ${({ theme }) => theme.text_primary};
    font-size: 0.8125rem;
    line-height: 1.4;
  }
`;

const DocumentLink = styled.a`
  display: inline-block;
  margin-top: 1rem;
  color: ${({ theme }) => theme.primary};
  text-underline-offset: 0.25em;
`;

const ExperienceCard = ({ experience }) => (
  <Card>
    <DateRange>{experience.date}</DateRange>
    <div>
      <Role>{experience.role}</Role>
      <Company>
        {experience.logo && <img src={experience.logo} alt="" width="24" height="24" loading="lazy" />}
        <span>{experience.company}</span>
      </Company>
      {experience.desc && (
        <Points>
          {[].concat(experience.desc).map((point) => (
            <li key={point}>{point}</li>
          ))}
        </Points>
      )}
      {!!experience.skills?.length && (
        <Skills role="list" aria-label="Skills used in this role">
          {experience.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </Skills>
      )}
      {experience.doc && (
        <DocumentLink href={experience.doc} target="_blank" rel="noopener noreferrer">
          View experience document
        </DocumentLink>
      )}
    </div>
  </Card>
);

export default ExperienceCard;
