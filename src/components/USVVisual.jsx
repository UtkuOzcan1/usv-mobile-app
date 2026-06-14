/**
 * Abstract, top-down catamaran USV illustration built from pure SVG.
 * Used as the hero centerpiece — no external image assets required.
 */
export default function USVVisual({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 360 360"
      role="img"
      aria-label="Abstract top-down view of a catamaran unmanned surface vehicle"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dbeafe" stopOpacity="0.95" />
          <stop offset="1" stopColor="#60a5fa" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="deck" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
        <radialGradient id="halo" cx="50%" cy="42%" r="55%">
          <stop offset="0" stopColor="#38bdf8" stopOpacity="0.4" />
          <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
        </radialGradient>
        <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* glow halo */}
      <circle cx="180" cy="160" r="150" fill="url(#halo)" />

      {/* sonar / range rings */}
      <g stroke="#38bdf8" strokeOpacity="0.16">
        <circle cx="180" cy="172" r="138" />
        <circle cx="180" cy="172" r="104" strokeOpacity="0.1" />
      </g>

      {/* wake lines */}
      <g stroke="#7dd3fc" strokeOpacity="0.25" strokeLinecap="round" strokeWidth="3">
        <path d="M118 320 C 132 290, 132 270, 120 248" />
        <path d="M242 320 C 228 290, 228 270, 240 248" />
      </g>

      {/* twin hulls */}
      <g filter="url(#soft)" opacity="0.5">
        <rect x="92" y="70" width="46" height="190" rx="23" fill="#1d4ed8" />
        <rect x="222" y="70" width="46" height="190" rx="23" fill="#1d4ed8" />
      </g>
      <rect x="94" y="66" width="42" height="190" rx="21" fill="url(#hull)" />
      <rect x="224" y="66" width="42" height="190" rx="21" fill="url(#hull)" />

      {/* cross deck / payload bay */}
      <rect x="120" y="118" width="120" height="92" rx="22" fill="url(#deck)" />
      <rect
        x="120"
        y="118"
        width="120"
        height="92"
        rx="22"
        stroke="#bae6fd"
        strokeOpacity="0.55"
      />

      {/* sensor mast */}
      <circle cx="180" cy="164" r="20" fill="#04111d" stroke="#7dd3fc" strokeWidth="2" />
      <circle cx="180" cy="164" r="7" fill="#7dd3fc" />
      <line x1="180" y1="144" x2="180" y2="128" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />

      {/* deck detail lines */}
      <g stroke="#e0f2fe" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round">
        <line x1="136" y1="132" x2="160" y2="132" />
        <line x1="200" y1="196" x2="224" y2="196" />
      </g>

      {/* motor pods */}
      <circle cx="115" cy="250" r="11" fill="#0ea5e9" />
      <circle cx="245" cy="250" r="11" fill="#0ea5e9" />
    </svg>
  );
}
