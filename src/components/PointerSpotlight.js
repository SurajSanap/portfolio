import { useEffect, useRef } from 'react';

export default function PointerSpotlight() {
  const lightRef = useRef(null);

  useEffect(() => {
    const light = lightRef.current;
    const page = document.documentElement;
    let frame = null;
    let x;
    let y;

    const hide = () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      delete light.dataset.visible;
    };

    const move = (event) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      x = event.clientX;
      y = event.clientY;
      if (frame !== null) return;

      frame = window.requestAnimationFrame(() => {
        frame = null;
        light.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        light.dataset.visible = 'true';
      });
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('blur', hide);
    page.addEventListener('pointerleave', hide);

    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('blur', hide);
      page.removeEventListener('pointerleave', hide);
      hide();
    };
  }, []);

  return (
    <div className="pointer-spotlight" aria-hidden="true">
      <div className="pointer-spotlight__glow" ref={lightRef} />
    </div>
  );
}
