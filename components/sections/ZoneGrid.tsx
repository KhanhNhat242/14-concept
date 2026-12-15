'use client'

import Image from 'next/image'
import { useState, type CSSProperties } from 'react'
import { ArrowRight } from '@/components/ui/Icons'
import { locations, type LocationId } from '@/data/locations'
import { zones, type Zone } from '@/data/zones'
import { selectZone } from '@/lib/booking-events'
import { formatPrice } from '@/lib/format'
import { track } from '@/lib/pixel'
import { nb } from '@/lib/typography'

type Filter = 'all' | LocationId

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  ...locations.map((l) => ({ id: l.id as Filter, label: `${l.name} (${l.zones.replace(' – ', '–')})` })),
]

// Tân Bình: 3 thẻ dọc; Quận 10 (cũ): 2 thẻ ngang – mỗi cơ sở lấp đúng 1 hàng 6 cột
const layout: Record<Zone['slug'], { card: string; media: string }> = {
  'zone-1': { card: 'lg:col-span-2', media: 'aspect-4/5' },
  'zone-2': { card: 'lg:col-span-2', media: 'aspect-4/5' },
  'zone-3': { card: 'sm:col-span-2 lg:col-span-2', media: 'aspect-4/5 sm:aspect-3/2 lg:aspect-4/5' },
  'zone-4': { card: 'lg:col-span-3', media: 'aspect-4/5 sm:aspect-3/2' },
  'zone-5': { card: 'lg:col-span-3', media: 'aspect-4/5 sm:aspect-3/2' },
}

export default function ZoneGrid() {
  const [filter, setFilter] = useState<Filter>('all')
  const groups = locations
    .filter((l) => filter === 'all' || l.id === filter)
    .map((loc) => ({ loc, items: zones.filter((z) => z.locationId === loc.id) }))
  const total = groups.reduce((n, g) => n + g.items.length, 0)

  return (
    <div>
      <div
        role="tablist"
        aria-label="Lọc zone theo cơ sở"
        className="no-scrollbar -mx-5 mb-6 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0 lg:mb-8"
      >
        {filters.map((f) => {
          const active = filter === f.id
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.id)}
              className={`min-h-11 shrink-0 rounded-full border px-5 text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] motion-reduce:active:scale-100 ${
                active
                  ? 'border-navy bg-navy text-white'
                  : 'border-ink-soft/40 bg-transparent text-charcoal hover:border-charcoal'
              }`}
            >
              {f.label}
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Đang hiển thị {total} zone
      </p>

      {/* Bento nhóm theo cơ sở: Tân Bình 3 ô dọc, Quận 10 (cũ) 2 ô ngang */}
      <div key={filter} className="space-y-10 lg:space-y-14">
        {groups.map((g, gi) => (
          <div key={g.loc.id}>
            <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-charcoal pb-3 lg:mb-6">
              <h3 className="text-lg font-semibold tracking-tight sm:text-xl">{g.loc.name}</h3>
              <p className="text-sm text-ink-soft tabular-nums">{g.loc.zones}</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6 lg:gap-8">
              {g.items.map((z, i) => (
                <ZoneCard key={z.slug} zone={z} index={gi * 3 + i} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

function ZoneCard({ zone, index }: { zone: Zone; index: number }) {
  const l = layout[zone.slug]
  const onBook = () => {
    selectZone(zone.slug)
    track('ViewContent', { content_name: zone.name, content_category: 'zone' })
  }

  return (
    <li
      className={`card-in group flex flex-col overflow-hidden rounded-md border border-line bg-paper ${l.card}`}
      style={{ '--d': `${index * 90}ms` } as CSSProperties}
    >
      <div className={`relative overflow-hidden ${l.media}`}>
        <Image
          src={zone.image}
          alt={zone.imageAlt}
          fill
          sizes={
            zone.locationId === 'quan-10'
              ? '(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw'
              : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
          }
          className="object-cover transition-transform duration-[1.4s] ease-(--ease-editorial) group-hover:scale-[1.04]"
        />
        {zone.isNew && (
          <span className="absolute top-4 left-4 rounded-sm bg-navy px-2.5 py-1 text-xs font-semibold text-white">
            Mới · 12/2026
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6 xl:p-8">
        <div className="flex items-baseline justify-between gap-4">
          <h4 className="text-h3 font-semibold">{zone.name}</h4>
          <p className="text-right text-[0.9375rem] font-medium whitespace-nowrap text-wood-deep">
            {formatPrice(zone.pricePerHour, 'giờ')}
          </p>
        </div>
        <p className="mt-1.5 text-[0.9375rem] text-ink-soft">{nb(zone.style)}</p>

        {/* Chỉ hiện thông số đã có; diện tích: TODO(data) trong data/zones.ts */}
        <dl className="mt-5 mb-6 space-y-1.5 border-t border-line pt-4 text-sm">
          {zone.lighting && (
            <div className="flex gap-2">
              <dt className="text-ink-soft">Ánh sáng:</dt>
              <dd className="font-medium">{nb(zone.lighting)}</dd>
            </div>
          )}
          {zone.areaM2 && (
            <div className="flex gap-2">
              <dt className="text-ink-soft">Diện tích:</dt>
              <dd className="font-medium">{zone.areaM2} m²</dd>
            </div>
          )}
        </dl>

        <a
          href="#dat-lich"
          onClick={onBook}
          className="mt-auto inline-flex min-h-11 items-center justify-between gap-3 border-t border-line pt-4 text-[0.9375rem] font-medium lg:pt-5"
        >
          <span>Đặt {zone.name} này</span>
          <span className="flex size-9 items-center justify-center rounded-full border border-charcoal/70 transition-colors duration-200 group-hover:border-navy group-hover:bg-navy group-hover:text-white">
            <ArrowRight className="size-4" />
          </span>
        </a>
      </div>
    </li>
  )
}
