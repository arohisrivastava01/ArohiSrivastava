export default function Logo({ size = 'md', className = '', title = 'AS', decorative = false }) {
  return (
    <img
      className={`as-logo as-logo-${size} ${className}`.trim()}
      src="/brand-logo.png"
      alt={decorative ? '' : title}
      aria-hidden={decorative ? 'true' : undefined}
    />
  );
}
