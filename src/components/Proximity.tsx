import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ArrowRight } from 'lucide-react';

export default function Proximity() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.5 });

  return (
    <div>
      
    </div>
  );
}
