import { useCountUp } from '../../hooks/useCountUp';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  className?: string;
}

export default function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  label,
  className = '',
}: AnimatedCounterProps) {
  const { ref, display } = useCountUp(value);

  return (
    <div className={`text-center ${className}`}>
      <span
        ref={ref}
        className="block font-heading text-4xl font-bold text-fundherz-cyan md:text-5xl lg:text-6xl"
      >
        {prefix}
        {display}
        {suffix}
      </span>
      <span className="mt-2 block text-sm text-white/50 md:text-base">{label}</span>
    </div>
  );
}
