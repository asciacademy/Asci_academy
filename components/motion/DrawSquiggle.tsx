export default function DrawSquiggle({ className = '' }: { className?: string; delay?: number }) {
  return <span className={`block h-0.5 w-12 rounded-full bg-blue ${className}`} aria-hidden />;
}
