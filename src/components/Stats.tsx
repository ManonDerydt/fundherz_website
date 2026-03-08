import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Stats() {
  const { elementRef: statsRef, isVisible: statsVisible } = useScrollAnimation();

  const stats = [
    { number: '85 000+', label: 'Membres' },
    { number: '200M€', label: 'investis sur nos projets' },
    { number: '1 850 000+', label: "d'investissements réalisés" },
  ];

  return (
    <div className="">
      
    </div>
  );
}
