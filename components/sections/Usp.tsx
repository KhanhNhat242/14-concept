import Image from 'next/image'
import type { CSSProperties } from 'react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { ArrowUpRight, Star } from '@/components/ui/Icons'
import { paperColors } from '@/data/backdrops'
import { site } from '@/data/site'
import { usps, type UspIcon } from '@/data/usp'
import { zones } from '@/data/zones'
import { formatDecimal, formatVND } from '@/lib/format'
import { nb } from '@/lib/typography'

/**
 * Bento: mỗi ô mang nội dung thật thay cho icon trang trí (ảnh 5 zone, giá, dải màu phông,
 * điểm Google). Ô 2×2 cho "5 zone"; lưới 4 cột desktop → 2 cột tablet → 1 cột mobile.
 */
const span: Record<UspIcon, string> = {
  zones: 'sm:col-span-2 lg:col-span-2 lg:row-span-2',
  canvas: '',
  light: '',
  star: 'sm:col-span-2 lg:col-span-2',
  makeup: 'lg:col-span-2',
  parking: 'lg:col-span-2',
}
const order: UspIcon[] = ['zones', 'canvas', 'light', 'star', 'makeup', 'parking']

/** Section 2 – 6 điểm mạnh & ưu đãi. Nền trắng sáng, padding 64 / 104px. */
export default function Usp() {
  const byIcon = Object.fromEntries(usps.map((u) => [u.icon, u])) as Record<UspIcon, (typeof usps)[number]>
  const zone1Price = zones.find((z) => z.slug === 'zone-1')?.pricePerHour

  return (
    <section aria-labelledby="usp-title" className="bg-paper py-16 lg:py-26">
      <Container>
        <SectionHeading
          id="usp-title"
          title="Một thương hiệu, nhiều không gian để sáng tạo"
          intro="Từ photographer, local brand đến người làm content: mọi thứ cần cho buổi chụp đã có sẵn tại studio."
        />

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-8">
          {order.map((key, i) => {
            const u = byIcon[key]
            const tone = key === 'makeup' ? 'border-beige bg-beige text-charcoal' : 'border-line bg-cream/70'
            const muted = key === 'makeup' ? 'text-charcoal' : 'text-ink-soft'
            const textOnly = key === 'makeup' || key === 'parking' || key === 'zones'
            return (
              <li
                key={key}
                data-reveal="up"
                style={{ '--reveal-delay': `${(i % 4) * 90}ms` } as CSSProperties}
                className={`relative flex flex-col overflow-hidden rounded-md border p-6 sm:p-7 xl:p-9 ${tone} ${span[key]}`}
              >
                {/* Ô giá: con số lớn kiểu Swiss */}
                {key === 'light' && zone1Price && (
                  <p className="text-[clamp(2rem,1.4rem+1.6vw,3rem)] leading-none font-semibold tracking-[-0.04em]">
                    {formatVND(zone1Price)}
                    <span className="ml-1 text-base font-medium tracking-normal text-ink-soft">/giờ</span>
                  </p>
                )}

                {/* Ô phông: dải màu phông giấy thật */}
                {key === 'canvas' && (
                  <div className="flex h-8 overflow-hidden rounded-sm ring-1 ring-charcoal/10" aria-hidden>
                    {paperColors.slice(0, 10).map((c) => (
                      <span key={c} className="flex-1" style={{ background: c }} />
                    ))}
                  </div>
                )}

                {/* Ô đánh giá: số liệu thật */}
                {key === 'star' && (
                  <p className="flex items-end gap-3">
                    <span className="text-[clamp(2.5rem,1.8rem+2vw,3.75rem)] leading-[0.85] font-semibold tracking-[-0.045em]">
                      {formatDecimal(site.rating.score)}
                    </span>
                    <span className="flex gap-0.5 pb-1 text-wood" aria-hidden>
                      {Array.from({ length: 5 }, (_, s) => (
                        <Star key={s} className="size-4" />
                      ))}
                    </span>
                  </p>
                )}

                <h3
                  className={
                    key === 'zones'
                      ? 'text-[clamp(1.5rem,1.1rem+1.2vw,2.5rem)] leading-tight font-semibold tracking-[-0.03em]'
                      : `text-h3 font-semibold ${textOnly ? '' : 'mt-6 lg:mt-8'}`
                  }
                >
                  {nb(u.title)}
                </h3>
                <p className={`mt-3 max-w-[32rem] text-[0.9375rem] leading-relaxed xl:text-base ${muted}`}>{nb(u.body)}</p>

                {key === 'star' && (
                  <a
                    href={site.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-medium underline decoration-ink-soft/50 underline-offset-4 transition-colors duration-150 hover:decoration-charcoal active:opacity-80"
                  >
                    Đọc đánh giá trên Google Maps
                    <ArrowUpRight className="size-4" />
                  </a>
                )}

                {/* Ô lớn: 5 ảnh zone, đặt sát đáy ô */}
                {key === 'zones' && (
                  <ul className="mt-8 grid grid-cols-5 gap-2 lg:mt-10 lg:flex-1 lg:grid-cols-6 lg:grid-rows-2 lg:gap-3" aria-label="5 zone concept">
                    {zones.map((z, zi) => (
                      <li key={z.slug} className={`flex flex-col ${zi < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
                        <div className="relative aspect-3/4 overflow-hidden rounded-sm bg-paper lg:aspect-auto lg:min-h-40 lg:flex-1">
                          <Image src={z.image} alt={z.imageAlt} fill sizes="(min-width: 1024px) 16vw, 18vw" className="object-cover" />
                          {z.isNew && (
                            <span className="absolute top-1 left-1 rounded-xs bg-navy px-1 py-px text-[0.5625rem] font-semibold text-white uppercase">
                              Mới
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-[0.6875rem] font-medium sm:text-xs">{z.name}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
