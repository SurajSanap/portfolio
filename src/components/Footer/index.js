import styled from 'styled-components';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import { Bio } from '../../data/constants';
import { SectionInner } from '../SectionLayout';

const FooterContainer = styled.footer`
  padding: 2rem var(--page-gutter, clamp(20px, 5vw, 64px));
  border-top: 1px solid var(--line);
  background: radial-gradient(ellipse at 50% 105%, color-mix(in srgb, var(--orchid) 5%, transparent), transparent 68%);

  [data-theme='default'] & {
    background: var(--layer);
  }
`;

const FooterWrapper = styled(SectionInner)`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 1.5rem 2rem;

  @media (max-width: 1020px) {
    grid-template-columns: minmax(0, 1fr) auto;
  }
`;

const Brand = styled.a`
  display: inline-flex;
  justify-self: start;
  color: ${({ theme }) => theme.text_primary};
  font-family: var(--font-display, sans-serif);
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -0.04em;
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.15rem;
  justify-content: center;

  @media (max-width: 1020px) {
    grid-row: 2;
    grid-column: 1 / -1;
    justify-content: start;
  }
`;

const NavLink = styled.a`
  color: ${({ theme }) => theme.text_secondary};
  font-size: 0.875rem;
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const Socials = styled.div`
  display: flex;
  gap: 0.4rem;
`;

const SocialLink = styled.a`
  display: grid;
  width: 2.65rem;
  height: 2.65rem;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 0.55rem;
  color: ${({ theme }) => theme.text_secondary};
  transition: border-color 180ms ease, color 180ms ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
  }

  svg {
    font-size: 1.2rem;
  }
`;

const Copyright = styled.p`
  grid-column: 1 / -1;
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
  color: ${({ theme }) => theme.text_secondary};
  font-size: 0.8125rem;
`;

function Footer() {
  return (
    <FooterContainer>
      <FooterWrapper>
        <Brand href="#about">{Bio.name}</Brand>
        <Nav aria-label="Footer">
          <NavLink href="#about">About</NavLink>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#experience">Experience</NavLink>
          <NavLink href="#skills">Skills</NavLink>
          <NavLink href="#education">Education</NavLink>
          <NavLink href="#contact">Contact</NavLink>
        </Nav>
        <Socials>
          <SocialLink href={Bio.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
            <LinkedInIcon />
          </SocialLink>
          <SocialLink href={Bio.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <GitHubIcon />
          </SocialLink>
        </Socials>
        <Copyright>&copy; 2024 {Bio.name}. All rights reserved.</Copyright>
      </FooterWrapper>
    </FooterContainer>
  );
}

export default Footer;
