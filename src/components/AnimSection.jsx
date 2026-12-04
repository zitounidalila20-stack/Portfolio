import { useInView } from '../hooks/useInView';

export function AnimSection({ children, className = '', delay = 0 }) {
  const [ref, visible] = useInView({ threshold: 0.12 });
  return (
    <div
      ref={ref}
      className={`opacity-0 translate-y-6 transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : ''
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
