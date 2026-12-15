'use client'

import { useEffect, useState } from 'react'
import { site } from '@/data/site'
import { Chat, Close, Messenger, Phone, Zalo } from '@/components/ui/Icons'
import { trackContact, type ContactChannel } from '@/lib/pixel'

const items: { channel: ContactChannel; label: string; href: string; external?: boolean }[] = [
  { channel: 'zalo', label: `Nhắn Zalo ${site.phoneDisplay}`, href: site.zaloUrl, external: true },
  { channel: 'messenger', label: 'Nhắn Messenger', href: site.messengerUrl, external: true },
  { channel: 'phone', label: `Gọi ${site.phoneDisplay}`, href: site.phoneTel },
]

const icon = (c: ContactChannel) =>
  c === 'zalo' ? <Zalo className="size-7" /> : c === 'messenger' ? <Messenger className="size-6" /> : <Phone className="size-5" />

/**
 * F-07: cụm 3 nút Zalo / Messenger / Gọi ghim góc phải dưới.
 * Mobile: gộp thành 1 nút để không che nội dung, và tự ẩn khi vùng có [data-hide-fab]
 * (nút gửi form đặt lịch) đang hiển thị.
 */
export default function FloatingContact() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const targets = document.querySelectorAll('[data-hide-fab]')
    if (!targets.length) return
    const visible = new Set<Element>()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)))
      setHidden(visible.size > 0 && window.innerWidth < 1024)
    })
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])

  return (
    <div
      className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-3 transition-[opacity,transform] duration-300 sm:right-6 sm:bottom-6 ${
        hidden ? 'pointer-events-none translate-y-4 opacity-0' : ''
      }`}
    >
      <ul
        className={`flex flex-col items-end gap-3 transition-all duration-300 lg:visible lg:translate-y-0 lg:opacity-100 ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0'
        }`}
      >
        {items.map((it) => (
          <li key={it.channel}>
            <a
              href={it.href}
              target={it.external ? '_blank' : undefined}
              rel={it.external ? 'noopener noreferrer' : undefined}
              aria-label={it.label}
              title={it.label}
              onClick={() => trackContact(it.channel)}
              className="group flex items-center gap-3"
            >
              <span className="pointer-events-none hidden rounded-md bg-charcoal px-3 py-1.5 text-sm text-cream opacity-0 transition-opacity group-hover:opacity-100 lg:block">
                {it.label}
              </span>
              <span
                className={`flex size-12 items-center justify-center rounded-full border shadow-[0_8px_24px_-12px_rgba(31,30,28,0.45)] transition-transform duration-200 group-hover:-translate-y-0.5 group-active:scale-95 motion-reduce:transition-none ${
                  it.channel === 'phone'
                    ? 'border-navy bg-navy text-white'
                    : 'border-line bg-paper text-navy'
                }`}
              >
                {icon(it.channel)}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Đóng liên hệ nhanh' : 'Mở liên hệ nhanh'}
        className="flex size-13 items-center justify-center rounded-full bg-navy text-white shadow-[0_10px_30px_-12px_rgba(31,30,28,0.6)] transition-transform duration-150 active:scale-95 lg:hidden"
      >
        {open ? <Close className="size-5" /> : <Chat className="size-6" />}
      </button>
    </div>
  )
}
