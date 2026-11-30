const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

function Svg({ children, className = 'h-5 w-5', strokeWidth = 1.6, viewBox = '0 0 24 24' }) {
  return (
    <svg viewBox={viewBox} className={className} strokeWidth={strokeWidth} aria-hidden="true" {...base}>
      {children}
    </svg>
  )
}

export const IconArrow = ({ className = 'h-4 w-4' }) => (
  <Svg className={className} strokeWidth={1.8}>
    <path d="M4 12h15" />
    <path d="m13 6 6 6-6 6" />
  </Svg>
)

export const IconArrowUpRight = ({ className = 'h-4 w-4' }) => (
  <Svg className={className} strokeWidth={1.8}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </Svg>
)

export const IconCheck = ({ className = 'h-4 w-4' }) => (
  <Svg className={className} strokeWidth={2}>
    <path d="m4.5 12.5 4.5 4.5L19.5 6.5" />
  </Svg>
)

export const IconRecover = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <path d="M4.5 9.5A7.5 7.5 0 0 1 19 8" />
    <path d="M19 4.5V8h-3.5" />
    <path d="M19.5 14.5A7.5 7.5 0 0 1 5 16" />
    <path d="M5 19.5V16h3.5" />
    <path d="M9 12h6" />
    <path d="M12 9v6" opacity="0.4" />
  </Svg>
)

export const IconWinback = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <circle cx="12" cy="8" r="3" />
    <path d="M5.5 19a6.5 6.5 0 0 1 13 0" />
    <path d="M18.5 5.5A8.5 8.5 0 0 0 4 11" />
    <path d="M20 8V4.5h-3.5" />
  </Svg>
)

export const IconThreads = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <circle cx="5" cy="6" r="2" />
    <circle cx="19" cy="6" r="2" />
    <circle cx="12" cy="18" r="2.2" />
    <path d="M7 6h10" />
    <path d="M6 8l5 8.2" />
    <path d="M18 8l-5 8.2" />
  </Svg>
)

export const IconRadar = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <circle cx="12" cy="12" r="8.5" opacity="0.35" />
    <circle cx="12" cy="12" r="4.5" opacity="0.6" />
    <path d="M12 12 18 7" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="15.5" cy="9" r="0.9" fill="currentColor" stroke="none" />
  </Svg>
)

export const IconPlug = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <path d="M9 3v5" />
    <path d="M15 3v5" />
    <path d="M6 8h12v3a6 6 0 0 1-12 0V8Z" />
    <path d="M12 17v4" />
  </Svg>
)

export const IconScan = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8" />
    <path d="M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8" />
    <path d="M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16" />
    <path d="M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" />
    <path d="M4 12h16" />
  </Svg>
)

export const IconBolt = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H13L13 2Z" />
  </Svg>
)

export const IconSync = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <path d="M20 7a8 8 0 0 0-14.5-2" />
    <path d="M4 3v5h5" />
    <path d="M4 17a8 8 0 0 0 14.5 2" />
    <path d="M20 21v-5h-5" />
  </Svg>
)

export const IconShield = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <path d="M12 3 5 6v5.5c0 4.5 3 7.7 7 9.5 4-1.8 7-5 7-9.5V6l-7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </Svg>
)

export const IconChart = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <path d="M4 20V10" />
    <path d="M10 20V4" />
    <path d="M16 20v-7" />
    <path d="M22 20H2" opacity="0.4" />
  </Svg>
)

export const IconMail = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </Svg>
)

export const IconSpark = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <path d="M12 3v4" />
    <path d="M12 17v4" />
    <path d="M3 12h4" />
    <path d="M17 12h4" />
    <path d="m5.6 5.6 2.8 2.8" />
    <path d="m15.6 15.6 2.8 2.8" />
    <path d="m18.4 5.6-2.8 2.8" />
    <path d="m8.4 15.6-2.8 2.8" />
  </Svg>
)

export const IconSearch = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </Svg>
)

export const IconLayers = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 13 9 5 9-5" opacity="0.6" />
    <path d="m3 17.5 9 5 9-5" opacity="0.35" />
  </Svg>
)

export const IconClock = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7v5l3.5 2" />
  </Svg>
)

export const IconDatabase = ({ className = 'h-5 w-5' }) => (
  <Svg className={className}>
    <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
    <path d="M4.5 5.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
    <path d="M4.5 11.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
  </Svg>
)

export const IconMenu = ({ className = 'h-5 w-5' }) => (
  <Svg className={className} strokeWidth={1.8}>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h10" />
  </Svg>
)

export const IconClose = ({ className = 'h-5 w-5' }) => (
  <Svg className={className} strokeWidth={1.8}>
    <path d="m6 6 12 12" />
    <path d="M18 6 6 18" />
  </Svg>
)

export const IconSun = ({ className = 'h-4 w-4' }) => (
  <Svg className={className} strokeWidth={1.6}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8" />
  </Svg>
)

export const IconMoon = ({ className = 'h-4 w-4' }) => (
  <Svg className={className} strokeWidth={1.6}>
    <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
  </Svg>
)

export const IconQuote = ({ className = 'h-6 w-6' }) => (
  <Svg className={className} strokeWidth={1.4}>
    <path d="M9.5 6C6.5 7 5 9.5 5 13v5h6v-6H8c0-2 .5-3.5 2.5-4.5L9.5 6Z" />
    <path d="M19.5 6c-3 1-4.5 3.5-4.5 7v5h6v-6h-3c0-2 .5-3.5 2.5-4.5L19.5 6Z" />
  </Svg>
)
