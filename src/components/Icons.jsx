/* Lightweight stroke icons (24x24). Inherit color via currentColor. */
const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const HomeIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M3 10.5 12 4l9 6.5" />
    <path d="M5 9.5V20h14V9.5" />
    <path d="M9.5 20v-5h5v5" />
  </svg>
);

export const ConceptIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3a6 6 0 0 1 3.5 10.9c-.6.4-1 1.1-1 1.8v.3H9.5v-.3c0-.7-.4-1.4-1-1.8A6 6 0 0 1 12 3Z" />
    <path d="M9.5 19h5" />
    <path d="M10.5 21h3" />
  </svg>
);

export const SystemIcon = (p) => (
  <svg {...base} {...p}>
    <rect x="4" y="4" width="7" height="7" rx="1.5" />
    <rect x="13" y="13" width="7" height="7" rx="1.5" />
    <path d="M7.5 11v3.5H17" />
    <path d="M13 7.5h3.5V13" />
  </svg>
);

export const MissionIcon = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3" />
  </svg>
);

export const InfoIcon = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 11v5" />
    <path d="M12 7.8h.01" />
  </svg>
);

export const ArrowRight = (p) => (
  <svg {...base} {...p}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const Shield = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
    <path d="m9 12 2 2 4-4.5" />
  </svg>
);

export const Coins = (p) => (
  <svg {...base} {...p}>
    <ellipse cx="12" cy="6.5" rx="7" ry="3" />
    <path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
    <path d="M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
  </svg>
);

export const Leaf = (p) => (
  <svg {...base} {...p}>
    <path d="M5 19c0-7 5-12 14-12 0 9-5 14-12 14-1 0-2 0-2-2Z" />
    <path d="M9 15c2.5-3 5-4.5 8-5" />
  </svg>
);

export const Stability = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3v18" />
    <path d="M4 8h16l-3 6H7L4 8Z" />
    <path d="M9 20h6" />
  </svg>
);

export const Simplicity = (p) => (
  <svg {...base} {...p}>
    <path d="M4 12h6" />
    <path d="M14 12h6" />
    <circle cx="12" cy="12" r="2.3" />
    <path d="M7 8.5 4 12l3 3.5M17 8.5l3 3.5-3 3.5" />
  </svg>
);

export const Modularity = (p) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="8.5" y="13.5" width="7" height="7" rx="1.5" />
  </svg>
);

export const Wave = (p) => (
  <svg {...base} {...p}>
    <path d="M3 8c2 0 2 2 4.5 2s2.5-2 5-2 2.5 2 4.5 2" />
    <path d="M3 13c2 0 2 2 4.5 2s2.5-2 5-2 2.5 2 4.5 2" />
    <path d="M3 18c2 0 2 1.5 4.5 1.5" />
  </svg>
);

export const Anchor = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="5" r="2" />
    <path d="M12 7v13" />
    <path d="M8 11h8" />
    <path d="M5 13c0 4 3 6 7 6s7-2 7-6" />
  </svg>
);

export const Book = (p) => (
  <svg {...base} {...p}>
    <path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15.5H5.5A1.5 1.5 0 0 1 4 18V5.5Z" />
    <path d="M20 5.5C20 4.7 19.3 4 18.5 4H13v15.5h5.5A1.5 1.5 0 0 0 20 18V5.5Z" />
  </svg>
);

export const Eye = (p) => (
  <svg {...base} {...p}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const Check = (p) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </svg>
);

export const Minus = (p) => (
  <svg {...base} {...p}>
    <path d="M6 12h12" />
  </svg>
);
