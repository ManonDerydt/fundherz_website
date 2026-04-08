import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { useTilt } from '../../hooks/useTilt';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxDegree?: number;
}

export default function TiltCard({ children, className = '', maxDegree = 8 }: TiltCardProps) {
  const { ref, style, onMouseMove, onMouseLeave } = useTilt(maxDegree);

  return (
    <motion.div
      ref={ref}
      style={style}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`rounded-2xl border border-fundherz-card-border bg-fundherz-card/50 backdrop-blur-xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
