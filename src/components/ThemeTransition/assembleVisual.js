import './AssembleVisual.css';

export function createAssembleVisual({ colors, timing }) {
  const scene = document.createElement('div');
  scene.className = 'assemble-scene';
  scene.dataset.phase = 'buildup';
  scene.setAttribute('aria-hidden', 'true');
  scene.style.setProperty('--assemble-violet', colors[0]);
  scene.style.setProperty('--assemble-light', colors[1]);
  scene.style.setProperty('--assemble-edge', colors[2]);
  scene.style.setProperty('--assemble-build', `${timing.buildUp}ms`);
  scene.style.setProperty('--assemble-impact', `${timing.impact}ms`);
  scene.style.setProperty('--assemble-after', `${timing.aftermath}ms`);

  const core = document.createElement('div');
  core.className = 'assemble-scene__core';
  const title = document.createElement('div');
  title.className = 'assemble-scene__title';
  title.textContent = 'Assemble';
  scene.append(core, title);

  for (let index = 0; index < 6; index += 1) {
    const beacon = document.createElement('span');
    beacon.className = 'assemble-scene__beacon';
    beacon.style.setProperty('--beacon-angle', `${15 + index * 60}deg`);
    beacon.style.setProperty('--beacon-delay', `${Math.round(timing.buildUp * index * 0.047)}ms`);
    scene.append(beacon);
  }

  document.body.append(scene);
  return {
    impact() { scene.dataset.phase = 'impact'; },
    aftermath() { scene.dataset.phase = 'aftermath'; },
    dispose() { scene.remove(); },
  };
}
