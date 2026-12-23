import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery.js';

const PIVOT = { x: 450, y: 70 };
const ARM_LENGTH = 280;

// How the beam swings: higher stiffness is faster, lower damping settles sooner.
const STIFFNESS = 0.035;
const DAMPING = 0.9;

/**
 * Swings the beam to `targetAngle` (degrees) like a spring and keeps the pans
 * hanging from its ends. It writes to the SVG elements directly, because
 * re-rendering React on every animation frame would be wasteful.
 */
export function useBalanceMotion(targetAngle, { beamRef, leftPanRef, rightPanRef }) {
  const motion = useRef({ angle: 0, velocity: 0 });
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const state = motion.current;
    let frame;

    function draw() {
      const radians = (state.angle * Math.PI) / 180;
      const dx = Math.cos(radians) * ARM_LENGTH;
      const dy = Math.sin(radians) * ARM_LENGTH;
      const panSway = -state.velocity * 0.6;
      const { x, y } = PIVOT;

      beamRef.current.setAttribute('transform', `rotate(${state.angle} ${x} ${y})`);
      leftPanRef.current.setAttribute(
        'transform',
        `translate(${x - dx} ${y - dy}) rotate(${panSway})`,
      );
      rightPanRef.current.setAttribute(
        'transform',
        `translate(${x + dx} ${y + dy}) rotate(${panSway})`,
      );
    }

    function settle() {
      state.angle = targetAngle;
      state.velocity = 0;
      draw();
    }

    function swing() {
      state.velocity = (state.velocity + (targetAngle - state.angle) * STIFFNESS) * DAMPING;
      state.angle += state.velocity;
      draw();

      const isMoving =
        Math.abs(state.velocity) > 0.01 || Math.abs(targetAngle - state.angle) > 0.02;
      if (isMoving) frame = requestAnimationFrame(swing);
      else settle();
    }

    if (reducedMotion) settle();
    else swing();

    return () => cancelAnimationFrame(frame);
  }, [targetAngle, reducedMotion, beamRef, leftPanRef, rightPanRef]);
}
