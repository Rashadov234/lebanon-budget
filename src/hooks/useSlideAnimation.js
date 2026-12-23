import { useCallback, useLayoutEffect, useRef } from 'react';
import { usePrefersReducedMotion } from './useMediaQuery.js';

/**
 * Makes the children of a container slide to their new places after a change.
 *
 * 1. Call `rememberPositions()` just before the state change.
 * 2. Give each child that may move a unique `data-slide-id`.
 */
export function useSlideAnimation(containerRef) {
  const positions = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const rememberPositions = useCallback(() => {
    positions.current = new Map(
      [...containerRef.current.children].map((element) => [
        element.dataset.slideId,
        element.getBoundingClientRect(),
      ]),
    );
  }, [containerRef]);

  // Runs after every render, but only acts when positions were just remembered.
  useLayoutEffect(() => {
    const before = positions.current;
    positions.current = null;
    if (!before || reducedMotion) return;

    [...containerRef.current.children].forEach((element) => {
      const from = before.get(element.dataset.slideId);
      const to = element.getBoundingClientRect();
      if (!from || (from.x === to.x && from.y === to.y)) return;

      element.animate(
        [
          { transform: `translate(${from.x - to.x}px, ${from.y - to.y}px)` },
          { transform: 'none' },
        ],
        { duration: 450, easing: 'cubic-bezier(.2, .8, .2, 1)' },
      );
    });
  });

  return rememberPositions;
}
