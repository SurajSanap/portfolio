import styled, { css } from 'styled-components';

const compactNavigation = '(max-width: 1020px)';

const control = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 42px;
  min-height: 42px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: transparent;
  color: var(--foreground);
  text-decoration: none;
  cursor: pointer;
  transition: color 180ms ease, background-color 180ms ease, border-color 180ms ease;

  &:hover {
    background: var(--surface);
    border-color: color-mix(in srgb, var(--gold) 42%, var(--line));
    color: var(--gold);
  }

  [data-theme='default'] &:hover {
    background: var(--layer);
    color: var(--orchid);
  }

  svg {
    width: 17px;
    height: 17px;
  }
`;

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  height: var(--header-height);
  border-bottom: 1px solid var(--line);
  background: var(--background);
  background: color-mix(in srgb, var(--background) 88%, transparent);
  backdrop-filter: blur(18px);

  &::after {
    content: '';
    position: absolute;
    inset: auto 0 -1px;
    height: 2px;
    background: var(--spectrum);
    transform: scaleX(var(--scroll-progress, 0));
    transform-origin: left;
    pointer-events: none;
  }

  [data-theme='default'] &::after {
    background: color-mix(in srgb, var(--orchid) 48%, var(--raised));
  }
`;

export const HeaderInner = styled.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 20px;
  width: min(var(--page-width), calc(100% - 2 * var(--page-gutter)));
  height: 100%;
  margin-inline: auto;

  @media ${compactNavigation} {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 12px;
  }
`;

export const Brand = styled.a`
  display: inline-flex;
  justify-self: start;
  align-items: center;
  gap: 11px;
  color: var(--foreground);
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;

  > span:first-child {
    display: grid;
    grid-auto-flow: column;
    justify-content: center;
    align-content: center;
    min-width: 34px;
    aspect-ratio: 1;
    border: 1px solid var(--line);
    border-color: color-mix(in srgb, var(--coral) 40%, transparent);
    border-radius: 9px;
    background: linear-gradient(145deg, color-mix(in srgb, var(--coral) 15%, transparent), color-mix(in srgb, var(--orchid) 7%, transparent));
    color: var(--gold);
  }

  > span:first-child span {
    color: var(--orchid);
  }

  [data-theme='default'] & > span:first-child {
    border-color: var(--line);
    background: var(--raised);
  }
`;

export const BrandName = styled.span`
  @media (max-width: 380px) {
    display: none;
  }
`;

export const NavItems = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(4px, 0.8vw, 14px);

  @media ${compactNavigation} {
    position: absolute;
    top: calc(100% + 9px);
    right: var(--page-gutter);
    left: var(--page-gutter);
    display: ${({ $open }) => ($open ? 'grid' : 'none')};
    justify-content: stretch;
    gap: 2px;
    padding: 12px;
    max-height: calc(100dvh - var(--header-height) - 24px);
    overflow-y: auto;
    border: 1px solid var(--line);
    border-radius: 14px;
    background: var(--surface);
    box-shadow: var(--shadow-raised, 0 20px 60px #0007);
  }
`;

export const NavLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding: 0 9px;
  border-radius: 7px;
  color: var(--muted);
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;

  &:hover, &[aria-current] {
    color: var(--gold);
    background: color-mix(in srgb, var(--gold) 7%, transparent);
  }

  [data-theme='default'] &:is(:hover, [aria-current]) {
    color: var(--gold);
    background: var(--raised);
  }
`;

export const MobileGitHub = styled(NavLink)`
  display: none;

  @media ${compactNavigation} {
    display: inline-flex;
  }
`;

export const NavActions = styled.div`
  display: flex;
  justify-self: end;
  gap: 8px;
  align-items: center;
`;

export const SearchButton = styled.button`
  ${control}
  gap: 8px;
  padding: 0 11px;
  font-size: 0.875rem;
  font-weight: 700;

  @media (max-width: 540px) {
    span { display: none; }
  }
`;

export const SourceLink = styled.a`
  ${control}

  @media ${compactNavigation} {
    display: none;
  }
`;

export const MotionControl = styled.button`
  ${control}
  &[aria-pressed='false'] { color: var(--gold); }

  ${({ $mobile }) => $mobile ? css`
    display: none;
    @media ${compactNavigation} {
      display: inline-flex;
      justify-content: start;
      gap: 8px;
      padding: 0 9px;
      color: var(--muted);
      font-size: 0.875rem;
      font-weight: 700;
    }
  ` : css`
    @media ${compactNavigation} {
      display: none;
    }
  `}
`;

export const MenuToggle = styled.button`
  ${control}
  display: none;

  @media ${compactNavigation} {
    display: inline-flex;
  }
`;
