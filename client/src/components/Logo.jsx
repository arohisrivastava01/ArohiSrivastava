export default function Logo({ size = 'md', className = '', title = 'AS', decorative = false }) {
  const dimensions = { sm: 44, md: 96, lg: 160 };
  const dimension = dimensions[size] ?? dimensions.md;

  return (
    <img
      className={`as-logo as-logo-${size} object-cover ${className}`.trim()}
      src="/brand-logo.png"
      alt={decorative ? '' : title}
      width={dimension}
      height={dimension}
      decoding="async"
      aria-hidden={decorative ? 'true' : undefined}
    />
  );
}
