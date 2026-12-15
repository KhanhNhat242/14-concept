import Image from 'next/image'
import type { CSSProperties } from 'react'
import { buttonClass } from '@/components/ui/Button'
import { ArrowRight, Star } from '@/components/ui/Icons'
import { locations } from '@/data/locations'
import { site } from '@/data/site'
import { zones } from '@/data/zones'
import { formatDecimal, formatPrice } from '@/lib/format'
import { nb } from '@/lib/typography'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/**
 * Section 1 – Hero (F-11). Vừa đúng 1 màn hình (100svh) trên mọi thiết bị.
 * Desktop: cột chữ 40% + ảnh tràn viền 60%. Mobile: ảnh co giãn lấp phần còn lại phía trên chữ.
 * Ảnh giữ sạch: chỉ 1 nhãn đánh giá thật và 1 dòng chú thích kiểu tạp chí.
 */
export default function Hero() {
  const zone1 = zones.find((z) => z.slug === 'zone-1')
  const fromPrice = formatPrice(zone1?.pricePerHour ?? null, 'giờ')

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex h-[100svh] min-h-[540px] flex-col bg-cream pt-16 lg:grid lg:min-h-[640px] lg:grid-cols-[2fr_3fr] lg:pt-[72px]"
    >
      {/* Ảnh không gian – 60% chiều rộng trên desktop */}
      <div className="hero-unveil relative min-h-[150px] flex-1 overflow-hidden lg:order-2 lg:h-full">
        <Image
          src="/images/site/hero/hero-main.jpg"
          alt="Zone 3 tại 14 Concept: vách gỗ ấm, ghế da đen và cửa kính đón ánh sáng tự nhiên"
          fill
          preload
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="hero-settle object-cover object-[50%_62%]"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-charcoal/45 via-transparent to-transparent" />

        <p className="absolute bottom-4 left-5 text-xs font-medium text-cream sm:bottom-6 sm:left-8 lg:bottom-8 lg:left-10">
          Zone 3 · Tân Bình
        </p>

        {/* Social proof: số liệu thật, dẫn sang Google Maps */}
        <a
          href={site.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${formatDecimal(site.rating.score)} sao, ${site.rating.count} đánh giá trên Google Maps`}
          className="glass-panel absolute top-4 left-4 inline-flex min-h-8 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors hover:bg-paper sm:top-6 sm:left-6 lg:top-8 lg:left-8"
        >
          <Star className="size-3.5 text-wood" />
          {formatDecimal(site.rating.score)}
          <span className="font-normal text-ink-soft">· {site.rating.count} đánh giá Google</span>
        </a>
      </div>

      {/* Cột thông tin */}
      <div className="relative flex flex-col justify-center px-5 pt-6 pb-7 sm:px-8 sm:pt-8 sm:pb-10 lg:order-1 lg:h-full lg:py-[clamp(2.5rem,8vh,5.5rem)] lg:pr-10 lg:pl-12 xl:pr-14 xl:pl-16 2xl:pr-20 2xl:pl-[max(6rem,calc((100vw-2200px)/2+6rem))]">
        <p className="hero-rise mb-3 text-sm font-medium text-ink-soft sm:mb-5 lg:mb-7" style={d(100)}>
          Studio cho thuê theo giờ<span className="hidden sm:inline"> · TP.HCM</span>
        </p>

        {/* Exaggerated Minimalism: con số "5 Zone" cực lớn làm điểm nhấn, câu phụ nhỏ hơn */}
        <h1 id="hero-title" className="hero-rise" style={d(200)}>
          <span className="block text-[clamp(4rem,1rem+11vw,7.5rem)] leading-[0.86] font-extrabold tracking-[-0.055em] lg:text-[min(9.6vw,17vh)]">
            5&nbsp;Zone
          </span>
          <span className="mt-3 block max-w-[30rem] text-[clamp(1.375rem,0.95rem+1.5vw,2.25rem)] leading-[1.15] font-medium tracking-[-0.025em] text-charcoal sm:mt-4 lg:mt-[min(1.6vw,2.6vh)] lg:max-w-none lg:text-[min(2.25vw,4.2vh)]">
            {nb('không gian concept cho mọi khung hình của bạn')}
          </span>
        </h1>

        <p
          className="hero-rise mt-4 hidden max-w-[34rem] text-lead text-ink-soft lg:mt-6 [@media(min-height:760px)]:block"
          style={d(320)}
        >
          {nb(
            'Thuê studio theo giờ với 5 zone đa phong cách. Miễn phí đèn, loa, phông giấy và tặng 1 giờ makeup khi book từ 2 giờ.',
          )}
        </p>

        <div className="hero-rise mt-4 sm:mt-6 lg:mt-8" style={d(420)}>
          <p className="text-[1.0625rem] font-medium tracking-tight sm:text-xl">
            Từ <span className="text-wood-deep">{fromPrice.replace('/', ' / ')}</span>
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft">
            {locations.map((l, i) => (
              <li key={l.id} className={`whitespace-nowrap ${i > 0 ? 'border-l border-line pl-4' : ''}`}>
                <span className="font-medium text-charcoal">{l.shortName}</span> {l.zones.replace(' – ', '–')}
              </li>
            ))}
          </ul>
        </div>

        <div data-hide-fab className="hero-rise mt-5 grid grid-cols-2 gap-3 sm:mt-7 sm:flex lg:mt-9" style={d(540)}>
          <a href="#dat-lich" className={buttonClass('primary', 'px-4 sm:px-7')}>
            Đặt lịch giữ Zone
            <ArrowRight className="hidden size-4 transition-transform group-hover:translate-x-0.5 sm:block" />
          </a>
          <a href="#khong-gian" className={buttonClass('outline', 'px-4 sm:px-7')}>
            Xem 5 Zone
          </a>
        </div>
      </div>
    </section>
  )
}
