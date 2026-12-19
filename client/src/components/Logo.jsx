export default function Logo({ size = 'md', className = '', title = 'Arohi Srivastava AS monogram', decorative = false }) {
  const dimensions = { sm: 44, md: 96, lg: 160 };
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
        <linearGradient id="as-bg" x1="20" y1="12" x2="142" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#07172b" />
          <stop offset=".62" stopColor="#081e34" />
          <stop offset="1" stopColor="#0b2d4b" />
        </linearGradient>
        <linearGradient id="as-a" x1="18" y1="138" x2="96" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1767ce" />
          <stop offset=".5" stopColor="#51aef4" />
          <stop offset="1" stopColor="#8ed8ff" />
        </linearGradient>
        <linearGradient id="as-s" x1="64" y1="132" x2="142" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1e72d2" />
          <stop offset=".52" stopColor="#58baf5" />
          <stop offset="1" stopColor="#b7eaff" />
        </linearGradient>
        <filter id="as-bevel" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="1.5" dy="2.2" stdDeviation="1.2" floodColor="#020815" floodOpacity=".9" />
        </filter>
      </defs>
      <circle cx="80" cy="80" r="72" fill="url(#as-bg)" />
      <g filter="url(#as-bevel)" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic" fontWeight="700">
        <text x="66" y="132" fontSize="132" fill="url(#as-a)" stroke="#62baf2" strokeWidth=".7">A</text>
        <text x="112" y="132" fontSize="116" fill="url(#as-s)" stroke="#82cefa" strokeWidth=".7">S</text>
      </g>
    </svg>
  );
}
