import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Vision() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.5 });

  return (
    <div>
    </div>
  );
}
