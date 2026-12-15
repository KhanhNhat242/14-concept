import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'light' | 'ghost-light'

const styles: Record<Variant, string> = {
  primary: 'bg-navy text-white hover:bg-navy-deep active:scale-[0.98]',
  outline: 'border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream active:scale-[0.98]',
  light: 'bg-cream text-charcoal hover:bg-paper',
  'ghost-light': 'border border-cream/40 text-cream hover:bg-cream hover:text-charcoal',
}

export const buttonClass = (variant: Variant = 'primary', extra = '') =>
  `group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-6 text-[0.9375rem] font-medium tracking-[-0.005em] whitespace-nowrap transition-[background-color,color,transform] duration-200 motion-reduce:transform-none ${styles[variant]} ${extra}`

export default function ButtonLink({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <a className={buttonClass(variant, className)} {...rest}>
      {children}
    </a>
  )
}
