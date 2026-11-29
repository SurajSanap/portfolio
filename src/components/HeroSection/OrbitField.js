import { useEffect, useRef, useState } from 'react';
import { FiRadio } from 'react-icons/fi';
import { OrbitCanvas, PulseButton } from './HeroStyle';
import { createOrbitRenderer } from './drawOrbit';

const pixelRatioLimit = 1.75;
const pulseDuration = 1.65;

function OrbitField({ themeMode, palette }) {
  const canvasRef = useRef(null);
  const sendPulse = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver !== 'function' || typeof ResizeObserver !== 'function') return;

    const canvas = canvasRef.current;
    const stage = canvas.parentElement;
    let context;
    try {
      context = canvas.getContext('2d');
    } catch {
      return;
    }
    if (!context) return;
    const drawOrbit = createOrbitRenderer(palette, themeMode);

    let visible = false;
    let frame = 0;
    let lastFrame = null;
    let seconds = 0;
    let orbitTime = 0;
    let pulseStarted = -pulseDuration;
    let width = 0;
    let height = 0;
    const target = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0 };

    const render = () => {
      if (!width || !height) return;
      const pulse = Math.min(1, (seconds - pulseStarted) / pulseDuration);
      drawOrbit(context, width, height, orbitTime, pointer, pulse);
      if (pulse < 1) {
        stage.style.setProperty('--pulse-glow', Math.sin(Math.PI * pulse) * (1 - pulse) * 0.52);
      } else if (stage.style.getPropertyValue('--pulse-glow')) {
        stage.style.removeProperty('--pulse-glow');
        delete stage.dataset.pulseActive;
      }
    };

    const tick = (now) => {
      const elapsed = lastFrame === null ? 0 : Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      seconds += elapsed;
      const charge = Math.max(0, 1 - (seconds - pulseStarted) / pulseDuration);
      orbitTime += elapsed * (1 + Math.sin(Math.PI * charge) * charge * 3.2);
      const damping = 1 - Math.exp(-elapsed * 7);
      pointer.x += (target.x - pointer.x) * damping;
      pointer.y += (target.y - pointer.y) * damping;
      render();
      frame = window.requestAnimationFrame(tick);
    };

    const syncPlayback = () => {
      if (visible && !document.hidden && width && height) {
        if (!frame) frame = window.requestAnimationFrame(tick);
      } else if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        lastFrame = null;
      }
    };

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, pixelRatioLimit);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      render();
      syncPlayback();
    };

    const move = (event) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      const bounds = stage.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      target.x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
      target.y = (event.clientY - bounds.top) / bounds.height * 2 - 1;
      stage.style.setProperty('--light-x', `${50 + target.x * 42}%`);
      stage.style.setProperty('--light-y', `${45 + target.y * 33}%`);
    };

    const center = () => {
      target.x = 0;
      target.y = 0;
      stage.style.removeProperty('--light-x');
      stage.style.removeProperty('--light-y');
    };

    sendPulse.current = () => {
      if (seconds - pulseStarted < pulseDuration) return;
      pulseStarted = seconds;
      if (themeMode === 'default') stage.dataset.pulseActive = 'true';
      syncPlayback();
    };

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    const sizes = new ResizeObserver(resize);
    resize();
    intersection.observe(stage);
    sizes.observe(stage);
    stage.addEventListener('pointermove', move, { passive: true });
    stage.addEventListener('pointerleave', center);
    stage.addEventListener('pointercancel', center);
    document.addEventListener('visibilitychange', syncPlayback);
    window.addEventListener('resize', resize);
    setReady(true);

    return () => {
      sendPulse.current = null;
      window.cancelAnimationFrame(frame);
      intersection.disconnect();
      sizes.disconnect();
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', center);
      stage.removeEventListener('pointercancel', center);
      document.removeEventListener('visibilitychange', syncPlayback);
      window.removeEventListener('resize', resize);
      stage.style.removeProperty('--pulse-glow');
      delete stage.dataset.pulseActive;
      center();
    };
  }, [palette, themeMode]);

  return (
    <>
      <OrbitCanvas ref={canvasRef} aria-hidden="true" />
      {ready && (
        <PulseButton type="button" onClick={() => sendPulse.current?.()}>
          <FiRadio aria-hidden="true" />
          Send pulse
        </PulseButton>
      )}
    </>
  );
}

export default OrbitField;
