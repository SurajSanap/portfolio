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

const scan = keyframes`
  0% { transform: translateY(-64%); opacity: 0; }
  16% { opacity: 0.58; }
  73% { opacity: 0.32; }
  100% { transform: translateY(64%); opacity: 0; }
`;

const doomCostumeGlitch = keyframes`
  0%, 100% { opacity: 0; visibility: hidden; }
  8% { opacity: 0.86; visibility: visible; clip-path: inset(8% 0 53%); transform: translateX(-1.6%); }
  16% { opacity: 0.78; visibility: visible; clip-path: inset(39% 0 0); transform: translateX(1.3%); }
  23% { opacity: 1; visibility: visible; clip-path: inset(0); transform: none; }
  79% { opacity: 0.86; visibility: visible; clip-path: inset(12% 0 48%); transform: translateX(1.5%); }
  91% { opacity: 0; visibility: hidden; }
`;

export const HeroContainer = styled.section`
  --portrait-radius: 22px;
  --orbit-angle: -18deg;
  position: relative;
  isolation: isolate;
  border-bottom: 1px solid color-mix(in srgb, var(--orchid) 15%, transparent);
  padding: clamp(68px, 8.5vw, 120px) var(--page-gutter, 24px);
  background:
    radial-gradient(ellipse at 79% 9%, color-mix(in srgb, var(--coral) 15%, transparent), transparent 41%),
    radial-gradient(ellipse at 92% 78%, color-mix(in srgb, var(--orchid) 13%, transparent), transparent 47%),
    radial-gradient(ellipse at 52% 108%, color-mix(in srgb, var(--mint) 7%, transparent), transparent 46%);

  &[data-hero-theme='doomsday'] {
    --portrait-radius: 12px;
    --orbit-angle: -36deg;
  }

  &[data-hero-theme='endgame'] {
    --orbit-angle: -4deg;
  }

  @media (max-width: 760px) {
    padding-block: 56px 64px;
    background:
      radial-gradient(ellipse at 85% 6%, color-mix(in srgb, var(--coral) 11%, transparent), transparent 48%),
      radial-gradient(ellipse at 66% 70%, color-mix(in srgb, var(--orchid) 13%, transparent), transparent 52%),
      radial-gradient(ellipse at 5% 108%, color-mix(in srgb, var(--mint) 9%, transparent), transparent 44%);
  }

  &[data-hero-theme='default'] {
    --portrait-radius: clamp(1.1rem, 2.4vw, 1.65rem);
    padding-block: clamp(3.25rem, 7.5vw, 6.5rem);
    border-color: var(--line);
    background: radial-gradient(ellipse at 87% 16%, var(--raised), transparent 52%);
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
    box-shadow: 0 0 12px color-mix(in srgb, var(--gold) 30%, transparent);
  }

  [data-hero-theme='default'] & {
    margin-bottom: 1rem;
    color: var(--orchid);
    font-size: 0.9rem;
    letter-spacing: 0.01em;
    text-transform: none;

    &::before {
      width: 22px;
      background: var(--orchid);
      box-shadow: none;
    }
  }
`;

export const Title = styled.h1`
  margin: 0;
  color: var(--hero-name, #f7e9df);
  font-family: var(--font-display, 'Space Grotesk', sans-serif);
  font-size: clamp(3.1rem, 7.9vw, 7rem);
  font-weight: 700;
  line-height: 0.99;
  letter-spacing: -0.075em;

  @media (forced-colors: active) {
    color: CanvasText;
  }

  @media (max-width: 760px) {
    font-size: clamp(2.85rem, 11.9vw, 5.25rem);
  }

  [data-hero-theme='default'] & {
    font-size: clamp(2.85rem, 10vw, 5.55rem);
    letter-spacing: -0.06em;
    line-height: 1.04;
    text-wrap: balance;
  }
`;

export const Summary = styled.p`
  max-width: 47ch;
  margin: 25px 0 0;
  color: var(--muted);
  font-size: clamp(1rem, 1.28vw, 1.125rem);
  line-height: 1.75;
  text-wrap: pretty;

  [data-hero-theme='default'] & {
    margin-top: 1.2rem;
    line-height: 1.8;
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
`;

export const HeroAction = styled.a.attrs(({ $primary }) => ({
  'data-primary': $primary ? '' : undefined,
}))`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 10px 17px;
  border: 1px solid ${({ $primary }) => $primary ? 'transparent' : 'var(--line)'};
  border-radius: 9px;
  background: ${({ $primary }) => $primary
    ? 'linear-gradient(105deg, var(--gold), var(--coral) 68%, var(--orchid))'
    : 'color-mix(in srgb, var(--orchid) 5%, transparent)'};
  color: ${({ $primary }) => $primary ? 'var(--background)' : 'var(--foreground)'};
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
    background: ${({ $primary }) => $primary
      ? 'color-mix(in srgb, var(--gold) 70%, var(--foreground))'
      : 'color-mix(in srgb, var(--coral) 9%, transparent)'};
    box-shadow: 0 6px 22px color-mix(in srgb, var(--coral) 19%, transparent);
  }

  &:focus-visible {
    outline: 2px solid var(--gold);
    outline-offset: 4px;
  }

  [data-hero-theme='default'] & {
    border-radius: 0.7rem;
    background: var(--surface);

    &:hover {
      border-color: var(--orchid);
      background: var(--raised);
      box-shadow: none;
    }

    &:focus-visible {
      outline-color: var(--orchid);
    }

    &[data-primary] {
      background: var(--gold);
      box-shadow: var(--shadow-soft);

      &:hover {
        background: var(--orchid);
        box-shadow: var(--shadow-raised);
      }
    }
  }
`;

export const PortraitStage = styled.div`
  width: 100%;
  max-width: 450px;
  padding: 1px;
  border-radius: calc(var(--portrait-radius) + 1px);
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--gold) 55%, transparent),
    color-mix(in srgb, var(--coral) 14%, transparent) 32%,
    color-mix(in srgb, var(--orchid) 44%, transparent) 66%,
    color-mix(in srgb, var(--mint) 66%, transparent)
  );
  box-shadow:
    0 30px 76px color-mix(in srgb, var(--background) 60%, transparent),
    0 0 38px color-mix(in srgb, var(--orchid) 11%, transparent);
  justify-self: end;

  [data-hero-theme='default'] & {
    background: var(--line);
    box-shadow: var(--shadow-raised);
  }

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
  border-radius: var(--portrait-radius);
  background-color: var(--surface);
  background:
    radial-gradient(ellipse at var(--light-x, 57%) var(--light-y, 26%), color-mix(in srgb, var(--gold) 27%, transparent), transparent 61%),
    radial-gradient(ellipse at 22% 23%, color-mix(in srgb, var(--coral) 22%, transparent), transparent 62%),
    radial-gradient(ellipse at 90% 49%, color-mix(in srgb, var(--orchid) 22%, transparent), transparent 58%),
    radial-gradient(ellipse at 96% 87%, color-mix(in srgb, var(--mint) 16%, transparent), transparent 60%),
    linear-gradient(145deg, var(--surface), var(--background));
  box-shadow: inset 0 0 42px color-mix(in srgb, var(--coral) 4%, transparent);

  [data-hero-theme='default'] & {
    background:
      radial-gradient(ellipse at var(--light-x, 57%) var(--light-y, 26%), var(--surface), transparent 70%),
      linear-gradient(145deg, var(--raised), #e7e5f0);

    &::after {
      opacity: 0.32;
    }
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 2;
    pointer-events: none;
    background:
      radial-gradient(ellipse at 4% 6%, color-mix(in srgb, var(--gold) 67%, transparent), transparent 45%),
      radial-gradient(ellipse at 100% 0%, color-mix(in srgb, var(--coral) 53%, transparent), transparent 45%),
      radial-gradient(ellipse at 6% 100%, color-mix(in srgb, var(--orchid) 67%, transparent), transparent 48%),
      radial-gradient(ellipse at 100% 100%, color-mix(in srgb, var(--mint) 53%, transparent), transparent 48%);
    box-shadow: inset 0 0 28px color-mix(in srgb, var(--orchid) 55%, transparent);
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

export const PortraitScan = styled.span`
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;

  &::after {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      transparent 43%, #dcd4ff40 48%, #f9f6ff 50%, #b2a6e87a 50.5%, transparent 56%
    );
    opacity: 0;
    content: '';
  }

  @media (prefers-reduced-motion: no-preference) {
    [data-hero-motion='on'] [data-pulse-active] &::after {
      animation: ${scan} 1.62s ease-in-out both;
    }
  }
`;

export const PortraitGrid = styled.div`
  --grid-line: color-mix(in srgb, var(--orchid) 11%, transparent);
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--grid-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
  background-size: 28px 28px;
  background-position: center;
  mask-image: linear-gradient(#000, transparent 95%);
`;

export const PortraitOrbit = styled.div`
  position: absolute;
  inset: 7% 12.5% 21%;
  border: 1px solid transparent;
  border-color:
    color-mix(in srgb, var(--gold) 38%, transparent)
    color-mix(in srgb, var(--coral) 27%, transparent)
    color-mix(in srgb, var(--orchid) 36%, transparent)
    color-mix(in srgb, var(--mint) 27%, transparent);
  border-radius: 50%;
  transform: rotate(var(--orbit-angle));

  &::before {
    position: absolute;
    inset: -9%;
    border: 1px dashed color-mix(in srgb, var(--orchid) 19%, transparent);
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
    box-shadow: 0 0 17px 2px color-mix(in srgb, var(--gold) 54%, transparent);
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
  border: 1px solid color-mix(in srgb, var(--gold) 50%, transparent);
  border-radius: 8px;
  color: var(--foreground);
  background: color-mix(in srgb, var(--surface) 94%, transparent);
  box-shadow: 0 4px 22px color-mix(in srgb, var(--background) 42%, transparent);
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
    color: var(--foreground);
    background: color-mix(in srgb, var(--orchid) 15%, var(--surface));
    border-color: var(--gold);
  }
`;

export const PortraitPhoto = styled.div`
  position: absolute;
  z-index: 1;
  bottom: -9%;
  left: 50%;
  width: 105%;
  transform: translateX(-50%);

  [data-hero-theme='default'] & {
    width: 100%;
    bottom: -3%;
  }
`;

export const PortraitImage = styled.img`
  display: block;
  width: 100%;
  height: auto;
  filter: saturate(0.9) contrast(1.04);
  mask-image: linear-gradient(#000 71%, transparent 96%);

  [data-hero-theme='default'] & {
    filter: none;
    mask-image: none;
  }
`;

export const DoomCostumeImage = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;

  @media (prefers-reduced-motion: no-preference) {
    &[data-doom-glitch] {
      animation: ${doomCostumeGlitch} 520ms step-end 110ms both;
    }
  }
`;
