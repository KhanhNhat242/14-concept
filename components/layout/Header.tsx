'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { nav, site } from '@/data/site'
import { buttonClass } from '@/components/ui/Button'
import { ArrowRight, Close, Menu, Phone } from '@/components/ui/Icons'
import { trackContact } from '@/lib/pixel'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ${
        scrolled || open ? 'glass-panel border-b border-line' : 'border-b border-transparent bg-cream'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[2200px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[72px] lg:px-12 xl:px-16 2xl:px-24">
        <a href="#top" aria-label={`${site.name} – về đầu trang`} className="shrink-0" onClick={() => setOpen(false)}>
          <Image
            src={site.logo.dark}
            alt={site.name}
            width={site.logo.width}
            height={site.logo.height}
            className="h-[22px] w-auto lg:h-6"
          />
        </a>

        <nav aria-label="Điều hướng chính" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-3">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative rounded-md px-3 py-2 text-[0.9375rem] text-charcoal/80 transition-colors hover:text-charcoal after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-charcoal after:transition-transform after:duration-200 hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phoneTel}
            onClick={() => trackContact('phone')}
            className="hidden items-center gap-2 px-3 text-[0.9375rem] font-medium tabular-nums xl:inline-flex"
          >
            <Phone className="size-4" />
            {site.phoneDisplay}
          </a>
          <div className="hidden min-[360px]:block">
            <a
              href="#dat-lich"
              className={buttonClass('primary', 'min-h-10 px-4 text-sm sm:min-h-11 sm:px-5 sm:text-[0.9375rem]')}
            >
              Đặt lịch ngay
              <ArrowRight className="hidden size-4 transition-transform group-hover:translate-x-0.5 sm:block" />
            </a>
          </div>
          <button
            type="button"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-md lg:hidden"
          >
            {open ? <Close className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-cream lg:hidden"
      >
        <nav aria-label="Điều hướng di động" className="flex h-full flex-col px-5 pt-6 pb-10 sm:px-8">
          <ul className="divide-y divide-line border-y border-line">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-5 text-2xl font-medium tracking-tight"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="size-5 text-ink-soft" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 pt-8">
            <a href="#dat-lich" onClick={() => setOpen(false)} className={buttonClass('primary', 'w-full')}>
              Đặt lịch ngay
              <ArrowRight className="size-4" />
            </a>
            <a
              href={site.phoneTel}
              onClick={() => trackContact('phone')}
              className={buttonClass('outline', 'w-full tabular-nums')}
            >
              <Phone className="size-4" />
              Gọi {site.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
