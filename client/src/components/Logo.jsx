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
          <stop stopColor="#07172b" /><stop offset=".62" stopColor="#081e34" /><stop offset="1" stopColor="#0b2d4b" />
        </linearGradient>
        <linearGradient id="as-a" x1="18" y1="138" x2="96" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1767ce" /><stop offset=".5" stopColor="#51aef4" /><stop offset="1" stopColor="#8ed8ff" />
        </linearGradient>
        <linearGradient id="as-s" x1="64" y1="132" x2="142" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1e72d2" /><stop offset=".52" stopColor="#58baf5" /><stop offset="1" stopColor="#b7eaff" />
        </linearGradient>
        <filter id="as-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="1.5" dy="2.2" stdDeviation="1.2" floodColor="#020815" floodOpacity=".9" />
        </filter>
      </defs>
      <circle cx="80" cy="80" r="72" fill="url(#as-bg)" />
      <g filter="url(#as-shadow)" fillRule="evenodd">
        <path d="M73 20h9l35 108c3 9 8 14 17 17v5H94v-5c10-2 17-6 14-15l-8-26H54l-12 30c-3 8 3 10 14 11v5H12v-5c9-3 14-8 18-18L62 25c2-5 6-5 11-5Zm-12 79h35L79 40Z" fill="url(#as-a)" stroke="#73c5f4" strokeWidth=".8" />
        <path d="M140 35v31h-6c-1-15-10-25-24-25-13 0-22 9-22 20 0 15 13 21 28 30 17 10 27 22 24 38-3 16-16 27-34 28-17 1-33-6-43-18l5-5c9 10 21 15 34 14 12-1 21-8 23-18 2-10-5-19-17-27l-24-16c-12-8-19-18-18-32 1-17 16-31 36-34 15-2 27 2 38 14Z" fill="url(#as-s)" stroke="#94d6f7" strokeWidth=".8" />
        <path d="M24 137c22-20 44-28 69-36 19-6 34-16 43-29l4 4c-9 17-26 28-47 36-25 9-43 17-63 31Z" fill="#62b8ed" opacity=".95" />
        <path d="M28 132c19-14 38-20 62-28 19-7 35-16 46-30" fill="none" stroke="#a9ddf7" strokeWidth="2" strokeLinecap="round" opacity=".78" />
      </g>
    </svg>
  );
}
