import React from 'react';
import { MdGridView, MdOutlineDescription } from 'react-icons/md';
import { Bio } from '../../data/constants';
import HeroImg from '../../images/HeroImage.jpg';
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

function movePortraitLight(event) {
  if (event.pointerType !== 'mouse') return;

  const stage = event.currentTarget;
  const { left, top, width, height } = stage.getBoundingClientRect();
  const horizontal = (event.clientX - left) / width;
  const vertical = (event.clientY - top) / height;

  stage.style.setProperty('--light-x', `${horizontal * 100}%`);
  stage.style.setProperty('--light-y', `${vertical * 100}%`);
  stage.style.setProperty('--tilt-x', `${(0.5 - vertical) * 7}deg`);
  stage.style.setProperty('--tilt-y', `${(horizontal - 0.5) * 7}deg`);
}

function resetPortraitLight(event) {
  const { style } = event.currentTarget;
  style.removeProperty('--light-x');
  style.removeProperty('--light-y');
  style.removeProperty('--tilt-x');
  style.removeProperty('--tilt-y');
}

const HeroSection = () => (
  <HeroContainer id="about" aria-labelledby="hero-title">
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

      <PortraitStage onPointerMove={movePortraitLight} onPointerLeave={resetPortraitLight}>
        <Portrait>
          <PortraitGrid aria-hidden="true" />
          <PortraitOrbit aria-hidden="true" />
          <PortraitImage src={HeroImg} alt={`Portrait of ${Bio.name}`} width="2998" height="2998" />
        </Portrait>
      </PortraitStage>
    </HeroInnerContainer>
  </HeroContainer>
);

export default HeroSection;
