import styled from 'styled-components';
import { Section, SectionInner, SectionSummary, SectionTitle } from '../SectionLayout';

export const Container = styled(Section)`
  background:
    radial-gradient(ellipse at 92% 15%, color-mix(in srgb, var(--orchid) 15%, transparent), transparent 48%),
    radial-gradient(ellipse at 2% 30%, color-mix(in srgb, var(--coral) 19%, transparent), transparent 44%),
    radial-gradient(ellipse at 60% 95%, color-mix(in srgb, var(--mint) 10%, transparent), transparent 50%);

  [data-theme='default'] & {
    background: var(--background);
  }
`;

export const Wrapper = SectionInner;

export const Header = styled.header`
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1.25rem 3rem;
  margin-bottom: clamp(1.75rem, 4vw, 3rem);

  [data-theme='default'] & {
    flex-direction: column;
    align-items: start;
    gap: 0.85rem;
    margin-bottom: clamp(1.25rem, 3vw, 2rem);
  }

  @media (max-width: 690px) {
    align-items: start;
    flex-direction: column;
  }
`;

export const Title = styled(SectionTitle)`
  font-size: clamp(2.75rem, 6.3vw, 5.6rem);
  letter-spacing: -0.075em;
  line-height: 0.94;

  span {
    color: var(--coral);
  }

  [data-theme='default'] & span {
    color: var(--orchid);
  }
`;

export const Desc = styled(SectionSummary)`
  max-width: 28rem;
  font-size: clamp(1rem, 1.8vw, 1.125rem);
  line-height: 1.65;
`;

export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.25rem;
  margin-bottom: 1.2rem;
  padding-top: 1rem;
  border-top: 1px solid var(--line);
`;

export const ToggleButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`;

export const ToggleButton = styled.button`
  min-height: 2.65rem;
  padding: 0.55rem 0.9rem;
  border: 1px solid ${({ $active }) => ($active ? 'var(--gold)' : 'var(--line)')};
  border-radius: 100px;
  background: transparent;
  color: ${({ $active, theme }) => ($active ? 'var(--gold)' : theme.text_secondary)};
  font: inherit;
  font-size: 0.875rem;
  font-weight: 650;
  cursor: pointer;
  transition: border-color 180ms ease, color 180ms ease;

  &[aria-pressed='true'] {
    background: linear-gradient(
      112deg, color-mix(in srgb, var(--coral) 13%, transparent),
      color-mix(in srgb, var(--gold) 9%, transparent),
      color-mix(in srgb, var(--orchid) 14%, transparent)
    );
  }

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.text_primary};
    outline-offset: 3px;
  }

  [data-theme='default'] &[aria-pressed='true'] {
    border-color: color-mix(in srgb, var(--orchid) 32%, var(--line));
    background: var(--raised);
    color: var(--gold);
  }

  @media (max-width: 460px) {
    padding-inline: 0.72rem;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const ProjectCount = styled.span`
  color: ${({ theme }) => theme.text_secondary};
  font-size: 0.875rem;
  white-space: nowrap;
`;

export const ViewControls = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.55rem 0.9rem;
`;

export const CardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: clamp(0.8rem, 2vw, 1.35rem);

  > * {
    grid-column: span 2;
  }

  > [data-featured] {
    grid-column: 1 / -1;
  }

  > [data-featured] ~ :nth-child(-n + 3) {
    grid-column: span 3;
  }

  @media (max-width: 860px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    > *,
    > [data-featured] ~ :nth-child(-n + 3) {
      grid-column: span 1;
    }
  }

  @media (max-width: 570px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
