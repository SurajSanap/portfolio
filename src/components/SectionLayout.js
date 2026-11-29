import styled, { keyframes } from 'styled-components';

const settleHeading = keyframes`
  from { opacity: 0.72; transform: translateY(0.22em); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Section = styled.section`
  padding: clamp(4.5rem, 9vw, 8rem) var(--page-gutter, clamp(20px, 5vw, 64px));

  [data-theme='default'] & {
    padding-block: clamp(3.25rem, 7vw, 6rem);
  }
`;

export const SectionInner = styled.div`
  width: 100%;
  max-width: var(--page-width, 1200px);
  margin-inline: auto;
`;

export const SectionSplit = styled(SectionInner)`
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.65fr);
  gap: clamp(2rem, 5vw, 5rem);

  [data-theme='default'] & {
    gap: clamp(1.5rem, 4vw, 4rem);
  }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

export const SectionHeading = styled.header`
  display: grid;
  gap: 0.85rem;
  align-content: start;
  min-width: 0;
`;

export const SectionLabel = styled.p`
  color: ${({ theme }) => theme.primary};
  font-family: var(--font-display, sans-serif);
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

export const SectionTitle = styled.h2`
  color: ${({ theme }) => theme.text_primary};
  font-family: var(--font-display, sans-serif);
  font-size: clamp(2.45rem, 5.4vw, 4.75rem);
  font-weight: 600;
  letter-spacing: -0.065em;
  line-height: 0.98;
  text-wrap: balance;

  [data-theme='default'] & {
    font-size: clamp(2.2rem, 5.2vw, 3.85rem);
    letter-spacing: -0.055em;
    line-height: 1.07;
  }

  @supports (animation-timeline: view()) and (animation-range: entry 0% cover 23%) {
    @media (prefers-reduced-motion: no-preference) {
      animation: ${settleHeading} 1ms ease-out both;
      animation-timeline: view();
      animation-range: entry 0% cover 23%;
    }
  }
`;

export const SectionSummary = styled.p`
  max-width: 38ch;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.7;

  [data-theme='default'] & {
    max-width: 54ch;
    text-wrap: pretty;
  }
`;
