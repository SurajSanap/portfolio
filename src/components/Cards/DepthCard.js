import styled, { keyframes } from 'styled-components';

const settle = keyframes`
  from { opacity: 0.78; transform: translateY(18px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Frame = styled.div`
  --card-accent: var(--gold);
  min-width: 0;
  perspective: 1050px;

  @supports (animation-timeline: view()) and (animation-range: entry 0% cover 25%) {
    @media (prefers-reduced-motion: no-preference) {
      html:not([data-motion='off']) & {
        animation: ${settle} 1ms ease-out both;
        animation-timeline: view();
        animation-range: entry 0% cover 25%;
      }
    }
  }
`;

function moveLight(event) {
  if (event.pointerType === 'touch' || document.documentElement.dataset.motion === 'off') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;

  const frame = event.currentTarget;
  const { left, top, width, height } = frame.getBoundingClientRect();
  if (!width || !height) return;

  const x = Math.max(0, Math.min(1, (event.clientX - left) / width));
  const y = Math.max(0, Math.min(1, (event.clientY - top) / height));
  frame.style.setProperty('--card-tilt-x', `${(0.5 - y) * 12}deg`);
  frame.style.setProperty('--card-tilt-y', `${(x - 0.5) * 12}deg`);
  frame.style.setProperty('--card-light-x', `${x * 100}%`);
  frame.style.setProperty('--card-light-y', `${y * 100}%`);
}

function resetLight(event) {
  const { style } = event.currentTarget;
  style.removeProperty('--card-tilt-x');
  style.removeProperty('--card-tilt-y');
  style.removeProperty('--card-light-x');
  style.removeProperty('--card-light-y');
}

export function DepthFrame(props) {
  return <Frame {...props} onPointerMove={moveLight} onPointerLeave={resetLight} onPointerCancel={resetLight} />;
}

export const DepthSurface = styled.article`
  position: relative;
  min-width: 0;
  height: 100%;
  border: 1px solid var(--line);
  border-radius: 1.1rem;
  background: var(--surface);
  background:
    radial-gradient(
      ellipse at 10% 0%, color-mix(in srgb, var(--card-accent) 13%, transparent), transparent 65%
    ),
    linear-gradient(145deg, var(--raised), var(--surface) 72%);
  box-shadow: 0 4px 0 var(--line), 0 9px 0 var(--layer), 0 16px 29px #0004, inset 0 1px 0 #fff1;
  transform-style: preserve-3d;

  [data-theme='default'] & {
    --card-hover-offset: -3px;
    --card-tilt-scale: 0.5;
    --card-glow-opacity: 0.28;
    --card-layer-depth: 7px;
    background: linear-gradient(150deg, var(--surface) 30%, var(--layer));
    box-shadow: var(--shadow-soft);

    &::before {
      mix-blend-mode: normal;
    }
  }

  &::before {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(
      ellipse at var(--card-light-x, 50%) var(--card-light-y, 50%),
      color-mix(in srgb, var(--card-accent) 26%, transparent), transparent 57%
    );
    mix-blend-mode: screen;
    opacity: 0;
    pointer-events: none;
    content: '';
  }

  @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    html:not([data-motion='off']) & {
      transition: transform 260ms ease-out, box-shadow 260ms ease-out, border-color 220ms ease;
    }

    html:not([data-motion='off']) &::before {
      transition: opacity 240ms ease;
    }

    html:not([data-motion='off']) ${Frame}:hover > & {
      transform: translateY(var(--card-hover-offset, -5px))
        rotateX(calc(var(--card-tilt-x, 0deg) * var(--card-tilt-scale, 1)))
        rotateY(calc(var(--card-tilt-y, 0deg) * var(--card-tilt-scale, 1)));
      border-color: color-mix(in srgb, var(--card-accent) 47%, var(--line));
      box-shadow: var(--shadow-raised, 0 5px 0 var(--line), 0 10px 0 var(--layer), 0 24px 36px #0006, inset 0 1px 0 #fff2);
    }

    html:not([data-motion='off']) ${Frame}:hover > &::before {
      opacity: var(--card-glow-opacity, 0.67);
    }

    html:not([data-motion='off']) & > [data-card-layer] {
      transform: translateZ(var(--card-layer-depth, 14px));
    }
  }
`;
