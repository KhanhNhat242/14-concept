import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

const base = (p: P) => ({
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  ...p,
})

export const ArrowRight = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const ArrowUpRight = (p: P) => (
  <svg {...base(p)}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

export const Phone = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 4h3.5l1.8 4.4-2.2 1.4a11 11 0 0 0 6.1 6.1l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" />
  </svg>
)

export const Messenger = (p: P) => (
  <svg {...base({ ...p, fill: 'currentColor', stroke: 'none' })}>
    <path d="M12 2.5C6.6 2.5 2.5 6.4 2.5 11.6c0 2.8 1.2 5.2 3.1 6.8v3.1l2.9-1.6c1.1.3 2.3.5 3.5.5 5.4 0 9.5-3.9 9.5-9.1S17.4 2.5 12 2.5Zm1 12.2-2.4-2.6-4.7 2.6 5.2-5.5 2.5 2.6 4.6-2.6-5.2 5.5Z" />
  </svg>
)

export const Zalo = (p: P) => (
  <svg {...base({ ...p, viewBox: '0 0 48 48', fill: 'currentColor', stroke: 'none' })}>
    <path d="M24 4C12.4 4 3 12.2 3 22.4c0 5.8 3 11 7.8 14.4-.3 2.4-1.4 4.6-3.2 6.2 3.6.3 7.1-.8 9.9-2.9 2.1.6 4.3.9 6.5.9 11.6 0 21-8.2 21-18.4S35.6 4 24 4Z" opacity=".16" />
    <path d="M13 18.5h8.2l-8.4 10.4H21M24.2 22.2v6.7m0-6.7c.8-.9 4.5-1.4 4.5 3.3s-3.6 4.2-4.5 3.4m8.6-11.4V29m4.7-3.3a3.3 3.3 0 1 1-6.6 0 3.3 3.3 0 0 1 6.6 0Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Star = (p: P) => (
  <svg {...base({ ...p, fill: 'currentColor', stroke: 'none' })}>
    <path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9L12 2.8Z" />
  </svg>
)

export const Pin = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
)

export const Car = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 16v-4l2-5h12l2 5v4M4 16h16M4 16v2.5M20 16v2.5M7.5 13h.01M16.5 13h.01" />
  </svg>
)

export const Check = (p: P) => (
  <svg {...base(p)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
)

export const Plus = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const Close = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export const Menu = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 8h16M4 16h16" />
  </svg>
)

export const Chat = (p: P) => (
  <svg {...base(p)}>
    <path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.1A8 8 0 1 1 20 12Z" />
  </svg>
)

/* ===== Icon nét mảnh cho 6 điểm mạnh ===== */
export const IconZones = (p: P) => (
  <svg {...base({ ...p, viewBox: '0 0 32 32', strokeWidth: 1.25 })}>
    <rect x="3" y="5" width="11" height="10" rx="1" />
    <rect x="18" y="5" width="11" height="10" rx="1" />
    <rect x="3" y="19" width="7" height="8" rx="1" />
    <rect x="12.5" y="19" width="7" height="8" rx="1" />
    <rect x="22" y="19" width="7" height="8" rx="1" />
  </svg>
)

export const IconCanvas = (p: P) => (
  <svg {...base({ ...p, viewBox: '0 0 32 32', strokeWidth: 1.25 })}>
    <path d="M5 4h22v17H5zM5 21c3 3 19 3 22 0M9 28l3-6m11 6-3-6" />
    <path d="M9 15c3-4 5-1 7-4s4-3 7 0" />
  </svg>
)

export const IconLight = (p: P) => (
  <svg {...base({ ...p, viewBox: '0 0 32 32', strokeWidth: 1.25 })}>
    <path d="M9 6h14l-3 9h-8L9 6ZM16 15v13M11 28h10M16 2v2M26 8l2-1M6 8 4 7" />
  </svg>
)

export const IconMakeup = (p: P) => (
  <svg {...base({ ...p, viewBox: '0 0 32 32', strokeWidth: 1.25 })}>
    <path d="M12 13h8v15h-8zM13 13V7l6-3v9M22 4l6 6M24 10l2-2" />
    <circle cx="16" cy="20" r="1.5" />
  </svg>
)

export const IconParking = (p: P) => (
  <svg {...base({ ...p, viewBox: '0 0 32 32', strokeWidth: 1.25 })}>
    <rect x="4" y="4" width="24" height="24" rx="2" />
    <path d="M12 23V9h5.5a4 4 0 0 1 0 8H12" />
  </svg>
)

export const IconStar = (p: P) => (
  <svg {...base({ ...p, viewBox: '0 0 32 32', strokeWidth: 1.25 })}>
    <path d="m16 3.5 3.8 7.8 8.5 1.2-6.2 6 1.5 8.5L16 23l-7.6 4 1.5-8.5-6.2-6 8.5-1.2L16 3.5Z" />
  </svg>
)
