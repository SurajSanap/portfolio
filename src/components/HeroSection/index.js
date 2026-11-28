import React from 'react';
import { MdGridView, MdOutlineDescription } from 'react-icons/md';
import { Bio } from '../../data/constants';
import HeroImg from '../../images/HeroImage.jpg';
import OrbitField from './OrbitField';
import {
  Actions,
  HeroAction,
  HeroContainer,
  HeroCopy,
  HeroInnerContainer,
  JobTitle,
  Portrait,
  PortraitGrid,
  PortraitImage,
  PortraitOrbit,
  PortraitStage,
  Summary,
  Title,
} from './HeroStyle';

const HeroSection = ({ motionEnabled = false, themeMode = 'default', palette }) => (
  <HeroContainer
    id="about"
    aria-labelledby="hero-title"
    data-hero-motion={motionEnabled ? 'on' : 'off'}
    data-hero-theme={themeMode}
  >
    <HeroInnerContainer>
      <HeroCopy>
        <JobTitle>Associate Software Engineer at Amdocs</JobTitle>
        <Title id="hero-title">{Bio.name}</Title>
        <Summary>
          I build backend services and APIs with Java and Python. My machine learning and
          generative AI projects span industrial safety, crop recommendations, and language learning.
        </Summary>
        <Actions>
          <HeroAction href="#projects" $primary>
            <MdGridView aria-hidden="true" />
            Explore projects
          </HeroAction>
          <HeroAction href={Bio.resume} target="_blank" rel="noopener noreferrer">
            <MdOutlineDescription aria-hidden="true" />
            View résumé
          </HeroAction>
        </Actions>
      </HeroCopy>

      <PortraitStage>
        <Portrait>
          <PortraitGrid aria-hidden="true" />
          <PortraitOrbit aria-hidden="true" />
          <PortraitImage src={HeroImg} alt={`Portrait of ${Bio.name}`} width="2998" height="2998" />
          {motionEnabled && <OrbitField themeMode={themeMode} palette={palette} />}
        </Portrait>
      </PortraitStage>
    </HeroInnerContainer>
  </HeroContainer>
);

export default HeroSection;
