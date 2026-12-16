'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { buttonClass } from '@/components/ui/Button'
import { ArrowRight, IconLight, Pin } from '@/components/ui/Icons'
import { locationById } from '@/data/locations'
import { zones, type Zone } from '@/data/zones'
import { selectZone } from '@/lib/booking-events'
import { track } from '@/lib/pixel'
import { nb } from '@/lib/typography'

const clamp = (n: number) => Math.min(1, Math.max(0, n))

/** Quanh mỗi thẻ có một quãng cuộn đứng yên để đọc chữ, ở giữa hai thẻ thì chuyển động êm */
const HOLD = 0.2
const withHold = (raw: number) => {
  const i = Math.floor(raw)
  const t = clamp((raw - i - HOLD) / (1 - 2 * HOLD))
  return i + t * t * (3 - 2 * t)
}

/**
 * F-01: carousel dọc 5 zone chạy theo cuộn trang. Khung được ghim (position: sticky), cả dải thẻ
 * trượt từ dưới lên; thẻ kế tiếp phóng to dần tới khi vào giữa thì hiện chữ đè lên ảnh.
 * JS chỉ ghi khoảng cách tới giữa khung vào --d (0 = đang xem, 1 = thẻ kế dưới, -1 = thẻ trên),
 * phần hiệu ứng nằm ở .zone-stack trong globals.css. Không chặn hay đổi tốc độ cuộn.
 */
export default function ZoneCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  /** Thẻ gần giữa khung nhất */
  const [active, setActive] = useState(0)
  /** Thẻ đã vào hẳn giữa khung chưa (mới hiện chữ) */
  const [settled, setSettled] = useState(true)

  /** Vị trí ghim và quãng cuộn cho mỗi thẻ; null khi các thẻ xếp dọc bình thường */
  const measure = () => {
    const trackEl = trackRef.current
    const stage = stageRef.current
    if (!trackEl || !stage) return null
    const style = getComputedStyle(stage)
    if (style.position !== 'sticky') return null
    return {
      offset: parseFloat(style.top) - trackEl.getBoundingClientRect().top,
      step: (trackEl.offsetHeight - stage.offsetHeight) / (zones.length - 1),
    }
  }

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const items = Array.from(list.children) as HTMLElement[]
    let frame = 0

    const update = () => {
      frame = 0
      const m = measure()
      if (!m) return
      const pos = withHold(Math.min(zones.length - 1, Math.max(0, m.offset / m.step)))
      items.forEach((el, i) => el.style.setProperty('--d', (i - pos).toFixed(4)))
      const nearest = Math.round(pos)
      setActive(nearest)
      setSettled(Math.abs(pos - nearest) < 0.12)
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
    const m = measure()
    if (m) window.scrollTo({ top: window.scrollY - m.offset + index * m.step })
  }

  return (
    <div
      ref={trackRef}
      role="group"
      aria-label="5 zone concept"
      className="zone-stack relative"
      style={{ '--count': zones.length } as CSSProperties}
    >
      <div ref={stageRef} className="zone-stage">
        {/* Nền: ảnh của zone đang xem, rất mờ */}
        <div aria-hidden className="zone-backdrop">
          {zones.map((z, i) => (
            <Image
              key={z.slug}
              src={z.image}
              alt=""
              fill
              sizes="50vw"
              className={`object-cover grayscale transition-opacity duration-700 ${active === i ? 'opacity-15' : 'opacity-0'}`}
            />
          ))}
        </div>

        <div className="relative mx-auto h-full w-full max-w-[2200px] px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <ol ref={listRef} className="zone-list">
            {zones.map((z, i) => (
              <li
                key={z.slug}
                className="zone-slide"
                data-active={active === i && settled}
                style={{ '--d': i } as CSSProperties}
                onClick={() => {
                  // Bấm vào thẻ đang ló ra ở trên/dưới thì đưa thẻ đó vào giữa
                  if (i !== active) goTo(i)
                }}
                onFocus={(e) => {
                  // Tab bằng bàn phím tới thẻ chưa vào giữa thì cuộn tới thẻ đó
                  if (i !== active && e.target.matches(':focus-visible')) goTo(i)
                }}
              >
                <ZoneSlide zone={z} index={i} />
              </li>
            ))}
          </ol>

        </div>
      </div>
    </div>
  )
}

/**
 * Một thẻ ảnh với số zone cỡ lớn vắt ngang mép trái: nửa ngoài màu navy, nửa trong ảnh màu kem trong suốt.
 * Hai lớp số đặt trùng vị trí, lớp trong bị khung ảnh cắt.
 */
function ZoneSlide({ zone, index }: { zone: Zone; index: number }) {
  const number = String(index + 1).padStart(2, '0')
  const onBook = () => {
    selectZone(zone.slug)
    track('ViewContent', { content_name: zone.name, content_category: 'zone' })
  }

  return (
    <article className="relative h-full">
      <span aria-hidden className="zone-number text-navy">
        {number}
      </span>

      <div data-dark className="absolute inset-0 overflow-hidden rounded-md bg-sand">
        <Image
          src={zone.image}
          alt={zone.imageAlt}
          fill
          sizes="(min-width: 1024px) 72vw, 80vw"
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-charcoal/25" />
        <div aria-hidden className="zone-shade absolute inset-0 bg-linear-to-b from-charcoal/55 from-45% to-charcoal/10" />
        <span aria-hidden className="zone-number text-cream/70">
          {number}
        </span>

        <div className="zone-copy absolute inset-0 flex flex-col p-5 text-cream sm:p-8 lg:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:justify-between lg:gap-10">
            <div>
              <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[clamp(1.75rem,1.2rem+1.8vw,3.25rem)] leading-tight font-semibold tracking-[-0.03em]">
                {zone.name}
                {zone.isNew && (
                  <span className="rounded-sm bg-cream px-2 py-1 text-xs font-semibold tracking-normal text-charcoal">
                    Mới 12/2026
                  </span>
                )}
              </h3>
              <p className="mt-1 max-w-[24ch] text-lead lg:mt-2">{nb(zone.style)}</p>
            </div>
            <ul className="space-y-2 text-sm lg:max-w-[18rem] lg:pt-3 lg:text-base">
              <li className="flex gap-2.5">
                <Pin className="mt-0.5 size-4.5 shrink-0 lg:size-5" />
                <span>
                  {locationById(zone.locationId).name}
                  {zone.areaM2 && `, ${zone.areaM2} m²`}
                </span>
              </li>
              {zone.lighting && (
                <li className="flex gap-2.5">
                  <IconLight className="mt-0.5 size-4.5 shrink-0 lg:size-5" />
                  <span>{nb(zone.lighting)}</span>
                </li>
              )}
            </ul>
          </div>

          <a href="#dat-lich" onClick={onBook} className={buttonClass('light', 'mt-auto self-end active:scale-[0.98]')}>
            Đặt {zone.name}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </article>
  )
}
