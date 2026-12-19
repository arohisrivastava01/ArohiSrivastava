export default function Logo({ size = 'md', className = '', title = 'Arohi Srivastava AS monogram', decorative = false }) {
  const dimensions = {
    sm: 44,
    md: 96,
    lg: 160,
  };
  const dimension = dimensions[size] ?? dimensions.md;

  return (
    <svg
      className={`as-logo as-logo-${size} ${className}`.trim()}
      width={dimension}
      height={dimension}
      viewBox="0 0 160 160"
      role="img"
      aria-label={title}
      aria-hidden={decorative ? 'true' : undefined}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="as-background" x1="20" y1="12" x2="142" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#061426" />
          <stop offset="1" stopColor="#0a2a44" />
        </linearGradient>
        <linearGradient id="as-sapphire" x1="35" y1="132" x2="126" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2575fc" />
          <stop offset="0.52" stopColor="#2a7de1" />
          <stop offset="1" stopColor="#7fb2f0" />
        </linearGradient>
        <filter id="as-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="160" height="160" rx="34" fill="url(#as-background)" />
      <path d="M34 118C48 78 65 40 84 25" fill="none" stroke="#7fb2f0" strokeWidth="4" strokeLinecap="round" opacity="0.38" />
      <g fill="none" stroke="url(#as-sapphire)" strokeLinecap="round" strokeLinejoin="round" filter="url(#as-glow)">
        <path d="M24 112L61 38C64 32 71 29 77 32L84 35L50 112" strokeWidth="11" />
        <path d="M36 83H70" strokeWidth="10" />
        <path d="M77 112L112 38C115 32 122 29 128 32L135 35L102 112" strokeWidth="11" />
        <path d="M92 82H126" strokeWidth="10" />
        <path d="M58 112C77 126 112 127 137 104" strokeWidth="8" />
      </g>
      <path d="M49 112C68 121 100 123 128 107" fill="none" stroke="#9bc5f7" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
}
