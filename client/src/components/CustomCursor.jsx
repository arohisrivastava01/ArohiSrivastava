import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const cursor = cursorRef.current;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const move = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };
    const animate = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      cursor.style.transform = `translate3d(${currentX - 11}px, ${currentY - 11}px, 0)`;
      requestAnimationFrame(animate);
    };
    const onEnter = () => cursor.classList.add('cursor-hover');
    const onLeave = () => cursor.classList.remove('cursor-hover');

    window.addEventListener('mousemove', move);
    const frame = requestAnimationFrame(animate);
    document.querySelectorAll('a, button, .skill-badge, .project-card').forEach((element) => {
      element.addEventListener('mouseenter', onEnter);
      element.addEventListener('mouseleave', onLeave);
    });

    return () => {
      window.removeEventListener('mousemove', move);
      cancelAnimationFrame(frame);
      document.querySelectorAll('a, button, .skill-badge, .project-card').forEach((element) => {
        element.removeEventListener('mouseenter', onEnter);
        element.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  return <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />;
}
