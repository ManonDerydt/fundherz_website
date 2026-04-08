import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface FloatingShapeProps {
  variant?: 'circle' | 'ring' | 'dot';
  size?: number;
  color?: string;
  className?: string;
  parallaxSpeed?: number;
  delay?: number;
}

export default function FloatingShape({
  variant = 'ring',
  size = 80,
  color = 'rgba(0, 232, 255, 0.12)',
  className = '',
  parallaxSpeed = 0.3,
  delay = 0,
}: FloatingShapeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -200 * parallaxSpeed]);

  return (
    <motion.div
      ref={ref}
      className={`pointer-events-none absolute ${className}`}
      style={{ y }}
      animate={{ y: [0, -15, 0] }}
      transition={{
        y: { repeat: Infinity, duration: 6, ease: 'easeInOut', delay },
      }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {variant === 'circle' && (
          <circle cx={size / 2} cy={size / 2} r={size / 2 - 2} fill={color} />
        )}
        {variant === 'ring' && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={size / 2 - 4}
            fill="none"
            stroke={color}
            strokeWidth={2}
          />
        )}
        {variant === 'dot' && (
          <circle cx={size / 2} cy={size / 2} r={size / 6} fill={color} />
        )}
      </svg>
    </motion.div>
  );
}
