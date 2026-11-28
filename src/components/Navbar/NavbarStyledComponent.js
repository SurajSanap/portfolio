import styled, { css } from 'styled-components';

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
    border-color: #846174;
    color: var(--gold);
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
  background: rgba(18, 14, 20, 0.88);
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
`;

export const HeaderInner = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 20px;
  width: min(var(--page-width), calc(100% - 2 * var(--page-gutter)));
  height: 100%;
  margin-inline: auto;

  @media (max-width: 900px) {
    grid-template-columns: 1fr auto;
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

  > span {
    display: grid;
    grid-auto-flow: column;
    justify-content: center;
    align-content: center;
    min-width: 34px;
    aspect-ratio: 1;
    border: 1px solid #ff947e66;
    border-radius: 9px;
    background: linear-gradient(145deg, #ff947e26, #f2a0ec12);
    color: var(--gold);
  }

  > span span {
    color: var(--orchid);
  }
`;

export const NavItems = styled.nav`
  display: flex;
  align-items: center;
  gap: clamp(4px, 1.1vw, 16px);

  @media (max-width: 900px) {
    position: absolute;
    top: calc(100% + 9px);
    right: var(--page-gutter);
    left: var(--page-gutter);
    display: ${({ $open }) => ($open ? 'grid' : 'none')};
    gap: 2px;
    padding: 12px;
    max-height: calc(100dvh - var(--header-height) - 24px);
    overflow-y: auto;
    border: 1px solid var(--line);
    border-radius: 14px;
    background: var(--surface);
    box-shadow: 0 20px 60px #0007;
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
    background: #ffd28c12;
  }
`;

export const MobileGitHub = styled(NavLink)`
  @media (min-width: 901px) {
    display: none;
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

  @media (max-width: 900px) {
    display: none;
  }
`;

export const MotionControl = styled.button`
  ${control}
  &[aria-pressed='false'] { color: var(--gold); }

  ${({ $mobile }) => $mobile ? css`
    display: none;
    @media (max-width: 900px) {
      display: inline-flex;
      justify-content: start;
      gap: 8px;
      padding: 0 9px;
      color: var(--muted);
      font-size: 0.875rem;
      font-weight: 700;
    }
  ` : css`
    @media (max-width: 900px) {
      display: none;
    }
  `}
`;

export const MenuToggle = styled.button`
  ${control}
  display: none;

  @media (max-width: 900px) {
    display: inline-flex;
  }
`;
