import React from 'react';
import { MdGridView, MdOutlineDescription } from 'react-icons/md';
import { Bio } from '../../data/constants';
import DoomSticker from '../../images/doom-portrait-sticker.png';
import HeroImg from '../../images/HeroImage.jpg';
import OrbitField from './OrbitField';
import {
  Actions,
  DoomCostumeImage,
  HeroAction,
  HeroContainer,
  HeroCopy,
  HeroInnerContainer,
  JobTitle,
  Portrait,
  PortraitGrid,
  PortraitImage,
  PortraitOrbit,
  PortraitPhoto,
  PortraitScan,
  PortraitStage,
  Summary,
  Title,
} from './HeroStyle';

const HeroSection = ({ motionEnabled = false, themeMode = 'default', palette, doomPortrait }) => (
  <HeroContainer
    id="about"
    aria-labelledby="hero-title"
    data-hero-motion={motionEnabled ? 'on' : 'off'}
    data-hero-theme={themeMode}
  >
    <HeroInnerContainer>
      <HeroCopy>
        <JobTitle>{Bio.headline}</JobTitle>
        <Title id="hero-title">{Bio.name}</Title>
        <Summary>{Bio.description}</Summary>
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

      <PortraitStage data-snap-target>
        <Portrait>
          <PortraitGrid aria-hidden="true" />
          <PortraitOrbit aria-hidden="true" />
          <PortraitPhoto data-snap-portrait>
            <PortraitImage src={HeroImg} alt={`Portrait of ${Bio.name}`} width="2998" height="2998" />
            {motionEnabled && doomPortrait && (
              <DoomCostumeImage
                src={DoomSticker}
                alt=""
                draggable={false}
                data-doom-glitch={doomPortrait === 'glitch' ? '' : undefined}
              />
            )}
          </PortraitPhoto>
          {themeMode === 'default' && <PortraitScan aria-hidden="true" />}
          {motionEnabled && <OrbitField themeMode={themeMode} palette={palette} />}
        </Portrait>
      </PortraitStage>
    </HeroInnerContainer>
  </HeroContainer>
);

export default HeroSection;
