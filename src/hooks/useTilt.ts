import { useMotionValue, useSpring, useTransform, MotionStyle } from 'framer-motion';
import { useCallback, useRef } from 'react';

export function useTilt(maxDegree = 8) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [maxDegree, -maxDegree]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [0, 1], [-maxDegree, maxDegree]), {
    stiffness: 200,
    damping: 20,
  });

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      x.set((e.clientX - rect.left) / rect.width);
      y.set((e.clientY - rect.top) / rect.height);
    },
    [x, y]
  );

  const onMouseLeave = useCallback(() => {
    x.set(0.5);
    y.set(0.5);
  }, [x, y]);

  const style: MotionStyle = {
    rotateX,
    rotateY,
    transformPerspective: 1000,
  };

  return { ref, style, onMouseMove, onMouseLeave };
}
