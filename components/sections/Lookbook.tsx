import Image from 'next/image'
import type { CSSProperties } from 'react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { ArrowRight } from '@/components/ui/Icons'
import { featuredBrands, lookbookShots } from '@/data/lookbooks'
import { nb } from '@/lib/typography'

/**
 * Section 5 – Khách đã chụp / Lookbook (F-08). Editorial Grid kiểu tạp chí:
 * 1 ảnh lớn 2×2 + ảnh nhỏ đều nhau + 1 ô chữ social proof (chỉ dữ liệu thật, không trích lời ai).
 * Mobile: dải cuộn ngang; sm: 3 cột; lg trở lên: 6 cột lấp đủ khung rộng.
 */
export default function Lookbook() {
  const brand = featuredBrands[0]
  const zones = new Set(lookbookShots.map((s) => s.zone)).size

  return (
    <section aria-labelledby="lookbook-title" className="bg-cream py-16 lg:py-26">
      <Container>
        <SectionHeading
          id="lookbook-title"
          title="Được local brand thời trang chọn chụp lookbook"
          intro="Lookbook, ảnh cưới và chân dung thực hiện tại các zone của studio."
        />
      </Container>

      <Container className="max-sm:px-0">
        <ul className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:grid sm:grid-flow-dense sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-6 lg:gap-7 2xl:gap-8">
          {lookbookShots.map((s, i) => {
            const lead = i === 0
            return (
              <li
                key={s.src}
                data-reveal={lead ? 'blur' : 'up'}
                style={{ '--reveal-delay': `${(i % 8) * 60}ms` } as CSSProperties}
                className={`w-[58vw] shrink-0 snap-start sm:w-auto ${lead ? 'sm:col-span-2 sm:row-span-2' : ''}`}
              >
                <figure className="group flex h-full flex-col">
                  <div
                    className={`relative overflow-hidden rounded-md border border-line bg-paper ${
                      lead ? 'aspect-3/4 sm:aspect-auto sm:flex-1' : 'aspect-3/4'
                    }`}
                  >
                    <Image
                      src={s.src}
                      alt={s.alt}
                      fill
                      sizes={lead ? '(min-width: 1024px) 34vw, (min-width: 640px) 64vw, 58vw' : '(min-width: 1024px) 16vw, (min-width: 640px) 32vw, 58vw'}
                      className="reveal-zoom object-cover object-top transition-transform duration-[1.2s] ease-(--ease-editorial) group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-3 border-t border-line pt-2.5 text-xs text-ink-soft">
                    <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-medium text-charcoal">{s.zone}</span>
                  </figcaption>
                </figure>
              </li>
            )
          })}

          {/* Ô chữ editorial: social proof thật (Blanke – Lookbook 34, 4,7★ Google) */}
          <li data-reveal="up" style={{ '--reveal-delay': '480ms' } as CSSProperties} className="w-[58vw] shrink-0 snap-start sm:w-auto">
            <div className="flex aspect-3/4 flex-col justify-between rounded-md bg-beige p-5 text-charcoal sm:p-6">
              <div>
                <p className="text-sm font-medium">{nb('Khách tiêu biểu')}</p>
                <p className="mt-3 text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] leading-none font-extrabold tracking-[-0.03em]">
                  {brand.name}
                </p>
                <p className="mt-2 text-[0.9375rem] font-medium">{nb(`${brand.project} chụp tại 14 Concept`)}</p>
              </div>
              <div>
                <p className="border-t border-charcoal/25 pt-3 text-sm">
                  {lookbookShots.length} khung hình · {zones} zone
                </p>
                <a
                  href="#dat-lich"
                  className="group/cta mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 transition-transform duration-150 hover:underline active:scale-[0.98]"
                >
                  Đặt lịch chụp
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
                </a>
              </div>
            </div>
          </li>
        </ul>

      </Container>
    </section>
  )
}
