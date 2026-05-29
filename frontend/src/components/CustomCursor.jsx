import React, { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
  const NUM_DOTS = 12; // Length of the magical trailing particle path
  const dotsRef = useRef([]);
  const coords = useRef({ x: 0, y: 0 });
  const positions = useRef(Array.from({ length: NUM_DOTS }, () => ({ x: 0, y: 0 })));
  
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      coords.current.x = e.clientX;
      coords.current.y = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Interactive hover triggers
    const addHover = () => setIsHovered(true);
    const removeHover = () => setIsHovered(false);

    const attachListeners = () => {
      const targets = document.querySelectorAll('a, button, .project-card, .service-card, .faq-item, input, textarea, select');
      targets.forEach(t => {
        t.removeEventListener('mouseenter', addHover);
        t.removeEventListener('mouseleave', removeHover);
        t.addEventListener('mouseenter', addHover);
        t.addEventListener('mouseleave', removeHover);
      });
    };

    attachListeners();
    const observer = new MutationObserver(attachListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    // RequestAnimationFrame update loop
    let animId;
    const updatePositions = () => {
      // Leader dot maps exactly to mouse position
      positions.current[0].x = coords.current.x;
      positions.current[0].y = coords.current.y;

      // Damped trailer spring mathematics for smooth lag/inertia tail
      for (let i = 1; i < NUM_DOTS; i++) {
        // Damping factor gets slower down the tail to stretch the particle trail
        const factor = 0.2 + (i * 0.035);
        positions.current[i].x += (positions.current[i - 1].x - positions.current[i].x) * factor;
        positions.current[i].y += (positions.current[i - 1].y - positions.current[i].y) * factor;
      }

      // Render positions using GPU-accelerated translate3d
      dotsRef.current.forEach((dot, index) => {
        if (dot) {
          const pos = positions.current[index];
          dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
        }
      });

      animId = requestAnimationFrame(updatePositions);
    };

    updatePositions();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, [isVisible]);

  // Disable custom cursor on mobile touch viewports
  if (typeof navigator !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)) {
    return null;
  }

  return (
    <div className={`custom-cursor-container ${isVisible ? 'visible' : ''}`}>
      {Array.from({ length: NUM_DOTS }).map((_, index) => (
        <div
          key={index}
          ref={el => (dotsRef.current[index] = el)}
          className={`cursor-particle ${isHovered ? 'hovered' : ''}`}
          style={{
            // Shrinking dot size down the tail
            width: `${Math.max(2, 10 - index * 0.75)}px`,
            height: `${Math.max(2, 10 - index * 0.75)}px`,
            // Decreasing opacity down the tail
            opacity: 1 - index * 0.08,
            zIndex: 1000000 - index,
            // Custom linear gradient color transition down the trail
            backgroundColor: index === 0 ? '#ffffff' : undefined,
            background: index > 0 
              ? `linear-gradient(135deg, var(--accent-color), var(--blue-accent))`
              : undefined
          }}
        />
      ))}
    </div>
  );
};

export default CustomCursor;
