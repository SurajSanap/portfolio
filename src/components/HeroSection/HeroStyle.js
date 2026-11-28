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

const refract = keyframes`
  from { background-size: 160% 100%; background-position: right center; }
  to { background-size: 100% 100%; background-position: left center; }
`;

export const HeroContainer = styled.section`
  position: relative;
  isolation: isolate;
  border-bottom: 1px solid #f2a0ec25;
  padding: clamp(68px, 8.5vw, 120px) var(--page-gutter, 24px);
  background:
    radial-gradient(ellipse at 79% 9%, #ff947e25, transparent 41%),
    radial-gradient(ellipse at 92% 78%, #f2a0ec21, transparent 47%),
    radial-gradient(ellipse at 52% 108%, #91e4c112, transparent 46%);

  @media (max-width: 760px) {
    padding-block: 56px 64px;
    background:
      radial-gradient(ellipse at 85% 6%, #ff947e1c, transparent 48%),
      radial-gradient(ellipse at 66% 70%, #f2a0ec20, transparent 52%),
      radial-gradient(ellipse at 5% 108%, #91e4c118, transparent 44%);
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
  color: var(--gold);
  font-family: var(--font-display, 'Space Grotesk', sans-serif);
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.55;
  letter-spacing: 0.06em;
  text-transform: uppercase;

  &::before {
    content: '';
    width: 28px;
    height: 1px;
    flex: none;
    background: var(--spectrum);
    box-shadow: 0 0 12px #ffd28c4d;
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
    width: fit-content;
    color: transparent;
    background: linear-gradient(
      105deg, #fff0e2 1%, var(--gold) 19%, var(--coral) 38%,
      var(--orchid) 56%, var(--mint) 78%, #fffaf2 95%
    );
    background-clip: text;
    background-size: 100% 100%;

    @media (prefers-reduced-motion: no-preference) {
      [data-hero-motion='on'] & {
        animation: ${refract} 1.5s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
    }
  }

  @media (forced-colors: active) {
    color: CanvasText;
    background: none;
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
  border: 1px solid ${({ $primary }) => $primary ? 'transparent' : '#f2a0ec45'};
  border-radius: 9px;
  background: ${({ $primary }) => $primary
    ? 'linear-gradient(105deg, var(--gold), var(--coral) 68%, var(--orchid))'
    : '#f2a0ec0b'};
  color: ${({ $primary, theme }) => $primary ? '#211018' : theme.text_primary};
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
    border-color: var(--gold);
    background: ${({ $primary }) => $primary ? '#ffe1bc' : '#ff947e14'};
    box-shadow: 0 6px 22px #ff947e30;
  }

  &:focus-visible {
    outline: 2px solid var(--gold);
    outline-offset: 4px;
  }
`;

export const PortraitStage = styled.div`
  width: 100%;
  max-width: 450px;
  padding: 1px;
  border-radius: 23px;
  background: linear-gradient(135deg, #ffd28c8c, #ff947e22 32%, #f2a0ec70 66%, #91e4c1a8);
  box-shadow: 0 30px 76px #10081073, 0 0 38px #f2a0ec1c;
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
  border-radius: 22px;
  background:
    radial-gradient(ellipse at var(--light-x, 57%) var(--light-y, 26%), #faac7446, transparent 61%),
    radial-gradient(ellipse at 22% 23%, #ff6e7e39, transparent 62%),
    radial-gradient(ellipse at 90% 49%, #e274ca39, transparent 58%),
    radial-gradient(ellipse at 96% 87%, #91e4c12a, transparent 60%),
    linear-gradient(145deg, #241623, #231922 64%, #152520);
  box-shadow: inset 0 0 42px #ff947e0a;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 2;
    pointer-events: none;
    background:
      radial-gradient(ellipse at 4% 6%, #ffd28caa, transparent 45%),
      radial-gradient(ellipse at 100% 0%, #ff947e88, transparent 45%),
      radial-gradient(ellipse at 6% 100%, #f2a0ecaa, transparent 48%),
      radial-gradient(ellipse at 100% 100%, #91e4c188, transparent 48%);
    box-shadow: inset 0 0 28px #f2a0ec8c;
    opacity: var(--pulse-glow, 0);
  }

  &::after {
    position: absolute;
    z-index: 3;
    inset: 13px;
    content: '';
    pointer-events: none;
    background:
      linear-gradient(var(--gold), var(--gold)) top left / 17px 1px,
      linear-gradient(var(--gold), var(--gold)) top left / 1px 17px,
      linear-gradient(var(--mint), var(--mint)) bottom right / 17px 1px,
      linear-gradient(var(--mint), var(--mint)) bottom right / 1px 17px;
    background-repeat: no-repeat;
    opacity: 0.75;
  }
`;

export const PortraitGrid = styled.div`
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(#f5b8d31b 1px, transparent 1px),
    linear-gradient(90deg, #f5b8d31b 1px, transparent 1px);
  background-size: 28px 28px;
  background-position: center;
  mask-image: linear-gradient(#000, transparent 95%);
`;

export const PortraitOrbit = styled.div`
  position: absolute;
  inset: 7% 12.5% 21%;
  border: 1px solid transparent;
  border-color: #ffd28c62 #ff947e45 #f2a0ec5c #91e4c145;
  border-radius: 50%;
  transform: rotate(-18deg);

  &::before {
    position: absolute;
    inset: -9%;
    border: 1px dashed #f3bdd531;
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
    background: var(--gold);
    box-shadow: 0 0 17px 2px #ffd28c89;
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
  border: 1px solid #ffd28c80;
  border-radius: 8px;
  color: #fff0e0;
  background: #231520ef;
  box-shadow: 0 4px 22px #10081065;
  font-family: var(--font-display);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 180ms ease, background-color 180ms ease, border-color 180ms ease;

  svg {
    width: 1rem;
    height: 1rem;
    color: var(--gold);
  }

  &:hover {
    color: #fff8ec;
    background: #402537;
    border-color: var(--gold);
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
  filter: saturate(0.9) contrast(1.04);
  mask-image: linear-gradient(#000 71%, transparent 96%);
`;
