import styled, { keyframes } from 'styled-components';

const rise = keyframes`
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const HeroContainer = styled.section`
  position: relative;
  isolation: isolate;
  border-bottom: 1px solid rgba(162, 169, 255, 0.13);
  padding: clamp(68px, 8.5vw, 120px) var(--page-gutter, 24px);
  background: radial-gradient(ellipse at 83% 43%, rgba(103, 119, 229, 0.13), transparent 52%);

  @media (max-width: 760px) {
    padding-block: 56px 64px;
    background: radial-gradient(ellipse at 68% 74%, rgba(103, 119, 229, 0.13), transparent 62%);
  }
`;

export const HeroInnerContainer = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(30px, 6vw, 84px);
  max-width: var(--page-width, 1200px);
  margin-inline: auto;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 44px;
  }
`;

export const HeroCopy = styled.div`
  position: relative;
  z-index: 1;

  @media (prefers-reduced-motion: no-preference) {
    [data-hero-motion='on'] & {
      animation: ${rise} 640ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }
  }
`;

export const JobTitle = styled.p`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 22px;
  color: ${({ theme }) => theme.primary};
  font-family: var(--font-display, 'Space Grotesk', sans-serif);
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.55;
  letter-spacing: 0.06em;
  text-transform: uppercase;

  &::before {
    content: '';
    width: 22px;
    height: 1px;
    flex: none;
    background: currentColor;
    box-shadow: 0 0 12px currentColor;
  }
`;

export const Title = styled.h1`
  margin: 0;
  color: ${({ theme }) => theme.text_primary};
  font-family: var(--font-display, 'Space Grotesk', sans-serif);
  font-size: clamp(3.1rem, 7.9vw, 7rem);
  font-weight: 700;
  line-height: 0.99;
  letter-spacing: -0.075em;

  @supports (background-clip: text) {
    color: transparent;
    background: linear-gradient(107deg, #f8fbff 28%, #e1edff 70%, #93e3d8 110%);
    background-clip: text;
  }

  @media (max-width: 760px) {
    font-size: clamp(2.85rem, 11.9vw, 5.25rem);
  }
`;

export const Summary = styled.p`
  max-width: 47ch;
  margin: 25px 0 0;
  color: ${({ theme }) => theme.text_secondary};
  font-size: clamp(1rem, 1.28vw, 1.125rem);
  line-height: 1.75;
  text-wrap: pretty;
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
`;

export const HeroAction = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 10px 17px;
  border: 1px solid ${({ $primary, theme }) => $primary ? theme.primary : 'rgba(162, 169, 255, 0.28)'};
  border-radius: 9px;
  background: ${({ $primary, theme }) => $primary ? theme.primary : 'rgba(162, 169, 255, 0.045)'};
  color: ${({ $primary, theme }) => $primary ? '#071a16' : theme.text_primary};
  font-size: 0.875rem;
  font-weight: 750;
  line-height: 1.4;
  text-decoration: none;
  transition: background-color 180ms ease, border-color 180ms ease, box-shadow 180ms ease;

  svg {
    width: 1.125rem;
    height: 1.125rem;
    flex: none;
  }

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    background: ${({ $primary }) => $primary ? '#a5ffe5' : 'rgba(112, 246, 207, 0.085)'};
    box-shadow: 0 6px 22px rgba(112, 246, 207, 0.12);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 4px;
  }
`;

export const PortraitStage = styled.div`
  width: 100%;
  max-width: 450px;
  justify-self: end;

  @media (prefers-reduced-motion: no-preference) {
    [data-hero-motion='on'] & {
      animation: ${rise} 760ms 100ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }
  }

  @media (max-width: 760px) {
    justify-self: center;
    max-width: 420px;
  }
`;

export const Portrait = styled.div`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  aspect-ratio: 1.04;
  border: 1px solid rgba(168, 193, 255, 0.22);
  border-radius: 22px;
  background:
    radial-gradient(ellipse at var(--light-x, 55%) var(--light-y, 38%), rgba(111, 134, 239, 0.28), transparent 65%),
    radial-gradient(ellipse at 8% 70%, rgba(57, 192, 173, 0.13), transparent 57%),
    linear-gradient(145deg, #141e32, #101b2b 64%, #0a101d);
  box-shadow: 0 32px 85px rgba(1, 5, 15, 0.38), inset 0 0 42px rgba(122, 150, 255, 0.05);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 2;
    pointer-events: none;
    background: radial-gradient(ellipse at 50% 48%, transparent 31%, #70f6cf80);
    box-shadow: inset 0 0 25px #a2a9ff99;
    opacity: var(--pulse-glow, 0);
  }

  &::after {
    position: absolute;
    z-index: 3;
    inset: 13px;
    content: '';
    pointer-events: none;
    background:
      linear-gradient(#9cc4dc, #9cc4dc) top left / 17px 1px,
      linear-gradient(#9cc4dc, #9cc4dc) top left / 1px 17px,
      linear-gradient(#9cc4dc, #9cc4dc) bottom right / 17px 1px,
      linear-gradient(#9cc4dc, #9cc4dc) bottom right / 1px 17px;
    background-repeat: no-repeat;
    opacity: 0.75;
  }
`;

export const PortraitGrid = styled.div`
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(166, 198, 226, 0.11) 1px, transparent 1px),
    linear-gradient(90deg, rgba(166, 198, 226, 0.11) 1px, transparent 1px);
  background-size: 28px 28px;
  background-position: center;
  mask-image: linear-gradient(#000, transparent 95%);
`;

export const PortraitOrbit = styled.div`
  position: absolute;
  inset: 7% 12.5% 21%;
  border: 1px solid rgba(167, 206, 248, 0.28);
  border-radius: 50%;
  transform: rotate(-18deg);

  &::before {
    position: absolute;
    inset: -9%;
    border: 1px dashed rgba(167, 206, 248, 0.17);
    border-radius: inherit;
    content: '';
  }

  &::after {
    position: absolute;
    top: 18%;
    right: 8%;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #91f9dc;
    box-shadow: 0 0 17px 2px rgba(112, 246, 207, 0.56);
    content: '';
  }
`;

export const OrbitCanvas = styled.canvas`
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;

export const PulseButton = styled.button`
  position: absolute;
  right: clamp(16px, 4.5%, 22px);
  bottom: clamp(16px, 4.5%, 22px);
  z-index: 4;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: 44px;
  padding: 8px 12px;
  border: 1px solid #70f6cf66;
  border-radius: 8px;
  color: #d4fff2;
  background: #0c1926ed;
  box-shadow: 0 4px 22px #04081366;
  font-family: var(--font-display);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 180ms ease, background-color 180ms ease, border-color 180ms ease;

  svg {
    width: 1rem;
    height: 1rem;
    color: ${({ theme }) => theme.primary};
  }

  &:hover {
    color: #f0fff9;
    background: #142c34;
    border-color: ${({ theme }) => theme.primary};
  }
`;

export const PortraitImage = styled.img`
  position: absolute;
  z-index: 1;
  bottom: -9%;
  left: 50%;
  display: block;
  width: 105%;
  height: auto;
  transform: translateX(-50%);
  filter: saturate(0.77) contrast(1.04);
  mask-image: linear-gradient(#000 71%, transparent 96%);
`;
