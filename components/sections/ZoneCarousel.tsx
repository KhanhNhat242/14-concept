'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { buttonClass } from '@/components/ui/Button'
import { ArrowRight } from '@/components/ui/Icons'
import { locationById } from '@/data/locations'
import { zones, type Zone } from '@/data/zones'
import { selectZone } from '@/lib/booking-events'
import { formatPrice } from '@/lib/format'
import { track } from '@/lib/pixel'
import { nb } from '@/lib/typography'

const clamp = (n: number) => Math.min(1, Math.max(0, n))

/**
 * F-01: carousel dọc 5 zone chạy theo cuộn trang. Thẻ đang xem được ghim (position: sticky),
 * thẻ kế tiếp trượt từ dưới lên và phủ lên trên. JS chỉ ghi tiến độ vào --in / --out;
 * phần hiệu ứng nằm ở .zone-stack trong globals.css. Không chặn hay đổi tốc độ cuộn.
 */
export default function ZoneCarousel() {
  const listRef = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const items = Array.from(list.children) as HTMLElement[]
    let frame = 0

    const update = () => {
      frame = 0
      const pinned = getComputedStyle(items[0]).position === 'sticky'
      const top = pinned ? parseFloat(getComputedStyle(items[0]).top) : 0
      const travel = window.innerHeight - top
      // Đọc hết vị trí trước rồi mới ghi style, tránh layout lặp
      const progress = items.map((el, i) => (i === 0 ? 1 : clamp(1 - (el.getBoundingClientRect().top - top) / travel)))
      items.forEach((el, i) => {
        el.style.setProperty('--in', pinned ? progress[i].toFixed(4) : '1')
        el.style.setProperty('--out', pinned ? (progress[i + 1] ?? 0).toFixed(4) : '0')
      })
      setActive(progress.findLastIndex((p) => p > 0.5))
    }
    const request = () => {
      frame ||= requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [])

  const goTo = (index: number) => {
    const list = listRef.current
    if (!list) return
    const items = Array.from(list.children) as HTMLElement[]
    const style = getComputedStyle(items[0])
    if (style.position !== 'sticky') {
      items[index].scrollIntoView({ block: 'start' })
      return
    }
    // Thẻ sticky không dùng scrollIntoView được: tính từ vị trí gốc trong danh sách
    const step = items[0].offsetHeight + parseFloat(getComputedStyle(items[1]).marginTop)
    window.scrollTo({ top: list.getBoundingClientRect().top + window.scrollY + index * step - parseFloat(style.top) })
  }

  return (
    <div role="group" aria-label="5 zone concept" className="zone-stack relative">
      <ol ref={listRef}>
        {zones.map((z, i) => (
          <li
            key={z.slug}
            className="zone-slide"
            onFocus={(e) => {
              // Tab bằng bàn phím tới thẻ đang bị che thì cuộn đúng tới thẻ đó
              if (i !== active && e.target.matches(':focus-visible')) goTo(i)
            }}
          >
            <ZoneSlide zone={z} />
          </li>
        ))}
      </ol>

      {/* Chỉ số thẻ, ghim cùng nhịp với các thẻ */}
      <div className="zone-index pointer-events-none absolute inset-0 z-10">
        <nav aria-label="Chọn zone" className="zone-pin flex items-start justify-end p-3 lg:p-5">
          <ul className="glass-panel pointer-events-auto flex rounded-md p-1">
            {zones.map((z, i) => (
              <li key={z.slug}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Xem ${z.name}`}
                  aria-current={active === i ? 'true' : undefined}
                  className={`size-11 rounded-sm text-sm font-medium tabular-nums transition-[background-color,color,transform] duration-200 active:scale-95 ${
                    active === i ? 'bg-navy text-white' : 'text-charcoal hover:bg-beige'
                  }`}
                >
                  {i + 1}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}

/** Một thẻ: chữ bên trái, ảnh bên phải có cạnh chéo. Mobile: ảnh trên (cạnh dưới chéo), chữ dưới. */
function ZoneSlide({ zone }: { zone: Zone }) {
  const onBook = () => {
    selectZone(zone.slug)
    track('ViewContent', { content_name: zone.name, content_category: 'zone' })
  }

  return (
    <article className="zone-card relative flex h-full flex-col overflow-hidden rounded-md border border-line bg-paper">
      {/* Khung ảnh nghiêng, ảnh bên trong nghiêng ngược lại nên không bị méo.
          Phần dư 3rem / 7rem bù cho độ lệch của cạnh chéo. */}
      <div className="relative min-h-36 flex-1 lg:absolute lg:inset-y-0 lg:right-0 lg:left-[46%] lg:h-auto">
        <div className="absolute inset-x-0 -top-12 bottom-0 -skew-y-5 overflow-hidden rounded-b-md bg-sand lg:inset-y-0 lg:-right-28 lg:left-0 lg:-skew-x-14 lg:skew-y-0 lg:rounded-none lg:rounded-bl-md">
          <div className="absolute inset-x-0 top-12 -bottom-12 skew-y-5 lg:inset-y-0 lg:right-28 lg:-left-28 lg:skew-x-14 lg:skew-y-0">
            <Image
              src={zone.image}
              alt={zone.imageAlt}
              fill
              sizes="(min-width: 1024px) 62vw, 100vw"
              className="zone-photo object-cover"
            />
          </div>
        </div>
      </div>

      <div className="zone-copy relative flex shrink-0 flex-col justify-between gap-4 p-5 pt-8 sm:p-8 sm:pt-16 lg:min-h-0 lg:w-[46%] lg:flex-1 lg:p-10 xl:p-14">
        <div className="lg:pr-6">
          <p className="max-w-[16ch] text-[clamp(1.375rem,1rem+1.9vw,3.25rem)] leading-[1.15] font-medium tracking-[-0.03em]">
            {nb(zone.style)}
          </p>
          {zone.lighting && (
            <p className="mt-2 max-w-[26rem] text-[0.9375rem] text-ink-soft lg:mt-5 lg:text-lg">{nb(zone.lighting)}</p>
          )}
        </div>

        <div className="lg:max-w-[70%]">
          <h3 className="flex items-center gap-3 text-[clamp(1.5rem,1.2rem+1.2vw,2.5rem)] leading-tight font-semibold tracking-[-0.03em]">
            {zone.name}
            {zone.isNew && (
              <span className="rounded-sm bg-navy px-2 py-1 text-xs font-semibold tracking-normal text-white">
                Mới 12/2026
              </span>
            )}
          </h3>
          <div className="mt-1 flex items-baseline justify-between gap-4 lg:block">
            <p className="text-[0.9375rem] text-ink-soft lg:text-base">
              {locationById(zone.locationId).name}
              {zone.areaM2 && `, ${zone.areaM2} m²`}
            </p>
          </div>
          <a href="#dat-lich" onClick={onBook} className={buttonClass('primary', 'mt-4 lg:mt-6')}>
            Đặt {zone.name}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </article>
  )
}
