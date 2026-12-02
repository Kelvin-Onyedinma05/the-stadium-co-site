type IconProps = {
  size?: number
  className?: string
  strokeWidth?: number
}

const base = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none' as const,
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
  'aria-hidden': true,
})

export const IconBag = ({ size = 20, className, strokeWidth = 1.7 }: IconProps) => (
  <svg {...base(size, className)} strokeWidth={strokeWidth}>
    <path d="M4 7h16l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.6H7a1.8 1.8 0 0 1-1.8-1.6L4 7Z" />
    <path d="M8.5 7V5.6A3.6 3.6 0 0 1 12 2a3.6 3.6 0 0 1 3.5 3.6V7" />
  </svg>
)

export const IconClose = ({ size = 18, className, strokeWidth = 1.8 }: IconProps) => (
  <svg {...base(size, className)} strokeWidth={strokeWidth}>
    <path d="M5 5l14 14M19 5L5 19" />
  </svg>
)

export const IconMinus = ({ size = 12, className, strokeWidth = 2 }: IconProps) => (
  <svg {...base(size, className)} strokeWidth={strokeWidth}>
    <path d="M5 12h14" />
  </svg>
)

export const IconPlus = ({ size = 12, className, strokeWidth = 2 }: IconProps) => (
  <svg {...base(size, className)} strokeWidth={strokeWidth}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const IconCheck = ({ size = 16, className, strokeWidth = 2.2 }: IconProps) => (
  <svg {...base(size, className)} strokeWidth={strokeWidth}>
    <path d="M4.5 12.5l5 5 10-11" />
  </svg>
)

export const IconArrow = ({ size = 16, className, strokeWidth = 1.8 }: IconProps) => (
  <svg {...base(size, className)} strokeWidth={strokeWidth}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)

export const IconPin = ({ size = 16, className, strokeWidth = 1.7 }: IconProps) => (
  <svg {...base(size, className)} strokeWidth={strokeWidth}>
    <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
)

export const IconClock = ({ size = 16, className, strokeWidth = 1.7 }: IconProps) => (
  <svg {...base(size, className)} strokeWidth={strokeWidth}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5V12l3.2 2" />
  </svg>
)

export const IconShield = ({ size = 14, className, strokeWidth = 1.7 }: IconProps) => (
  <svg {...base(size, className)} strokeWidth={strokeWidth}>
    <path d="M12 2.5l8 3v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6l8-3Z" />
    <path d="M8.6 12l2.4 2.4 4.4-4.8" />
  </svg>
)

export const IconInstagram = ({ size = 15, className, strokeWidth = 1.7 }: IconProps) => (
  <svg {...base(size, className)} strokeWidth={strokeWidth}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.2 6.9h.01" strokeWidth={2.4} />
  </svg>
)

export const IconTikTok = ({ size = 15, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M16.5 2h-2.9v12.6a2.5 2.5 0 1 1-2.5-2.5c.3 0 .5 0 .8.1V9.2a5.4 5.4 0 1 0 4.6 5.4V8.3a6.2 6.2 0 0 0 3.5 1.1V6.5a3.4 3.4 0 0 1-3.5-3.4V2Z" />
  </svg>
)
