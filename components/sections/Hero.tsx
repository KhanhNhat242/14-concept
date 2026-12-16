import Image from 'next/image'
import type { CSSProperties } from 'react'
import { buttonClass } from '@/components/ui/Button'
import { ArrowRight, Star } from '@/components/ui/Icons'
import DepthText from '@/components/ui/DepthText'
import { locations } from '@/data/locations'
import { site } from '@/data/site'
import { zones } from '@/data/zones'
import { formatDecimal, formatPrice } from '@/lib/format'
import { nb } from '@/lib/typography'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/** Ảnh bồng bềnh: mỗi ảnh một nhịp nhấp nhô (bob) và lắc (sway) riêng, tính bằng giây, để không chuyển động đồng loạt */
const float = (ms: number, bob: number, sway: number) =>
  ({ ...d(ms), '--bob': `${bob}s`, '--sway': `${sway}s` }) as CSSProperties

/** Chữ số trang trí cỡ lớn, lấy từ tên 14 Concept */
const digit =
  'pointer-events-none absolute z-10 text-[min(11vw,calc(var(--hero-h)*0.19))] leading-none font-medium tracking-[-0.045em] select-none'

/**
 * Section 1 – Hero (F-11). Bố cục collage tạp chí, vừa 1 màn hình (100svh), desktop lớn tối đa 1000px.
 * Chiều cao nằm ở biến --hero-h, cỡ chữ tính theo biến này để luôn khớp khung.
 * Desktop: 3 ảnh so le (trái chạm đáy, giữa cách header một khoảng, phải tràn góc), tiêu đề 3 dòng lệch nhau đè lên ảnh trái,
 * chữ số "1" – "4" của thương hiệu làm hoạ tiết. Vị trí tính theo % khung dưới header.
 * Mobile: collage 3 ảnh phía trên, tiêu đề đè mép dưới ảnh, CTA luôn nằm trong màn hình đầu.
 */
export default function Hero() {
  const zone1 = zones.find((z) => z.slug === 'zone-1')
  const fromPrice = formatPrice(zone1?.pricePerHour ?? null, 'giờ')

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative h-(--hero-h) min-h-[560px] [--hero-h:100svh] lg:[--hero-h:min(100svh,1000px)] overflow-hidden bg-cream pt-16 lg:min-h-[660px] lg:pt-[72px]"
    >
      <div className="relative flex h-full flex-col lg:block">
        {/* Collage ảnh */}
        <div className="relative min-h-0 flex-1 lg:absolute lg:inset-0">
          {/* Trừ 0.14em khoảng trống trên đầu chữ số để đỉnh số "1" thẳng mép trên ảnh giữa */}
          <span
            aria-hidden="true"
            className={`${digit} top-[4%] left-[39.5%] hidden -translate-y-[0.14em] lg:block`}
          >
            1
          </span>

          {/* Ảnh chạm mép (trái: đáy, phải: đáy + phải) kéo dư ra ngoài khung để khi bồng bềnh không hở mép */}
          <div
            className="hero-unveil hero-float absolute top-4 bottom-0 left-5 w-[50%] overflow-hidden sm:left-8 lg:top-[31%] lg:-bottom-7 lg:left-[6%] lg:w-[28%]"
            style={float(0, 7, 11)}
          >
            <Image
              src="/images/site/hero/hero-left.jpg"
              alt="Người mẫu váy be dáng rộng chụp trên phông canvas Set 030 của 14 Concept"
              fill
              preload
              sizes="(min-width: 1024px) 28vw, 50vw"
              className="hero-settle object-cover object-[50%_0%]"
            />
          </div>

          <div
            className="hero-unveil hero-float absolute top-4 right-5 h-[calc(46%-1rem)] w-[31%] overflow-hidden sm:right-8 lg:right-auto lg:top-[4%] lg:left-[61.5%] lg:h-[28%] lg:w-[18.5%]"
            style={float(150, 5.6, 8.4)}
          >
            <Image
              src="/images/site/zones/zone-2.jpg"
              alt="Zone 2 tại 14 Concept: ghế bành vàng và đèn sàn bên tường vàng cổ điển"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 19vw, 31vw"
              className="hero-settle object-cover object-[50%_75%]"
            />
          </div>

          <div
            className="hero-unveil hero-float absolute -right-5 bottom-[14%] h-[34%] w-[calc(38%+1.25rem)] overflow-hidden lg:-bottom-7 lg:h-[calc(31%+1.75rem)] lg:w-[calc(38.5%+1.25rem)]"
            style={float(300, 6.4, 9.8)}
          >
            <Image
              src="/images/site/hero/hero-main.jpg"
              alt="Zone 3 tại 14 Concept: vách gỗ ấm, ghế da đen và cửa kính đón ánh sáng tự nhiên"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 39vw, 38vw"
              className="hero-settle object-cover object-[50%_62%]"
            />
          </div>

          <span
            aria-hidden="true"
            className={`${digit} right-[12%] bottom-[31%] hidden translate-y-[42%] lg:block`}
          >
            4
          </span>
        </div>

        {/* Nhãn nhỏ góc trên trái */}
        <p className="hero-rise absolute top-[7%] left-[7.5%] hidden text-sm font-medium lg:block" style={d(100)}>
          Studio cho thuê theo giờ
        </p>
        <p className="hero-rise absolute top-[16%] left-[29%] hidden text-sm font-medium lg:block" style={d(160)}>
          TP.HCM
        </p>

        {/* Tiêu đề 3 dòng so le, khối 3D nghiêng theo con trỏ */}
        <h1
          id="hero-title"
          className="hero-rise relative z-10 -mt-[0.55em] px-5 text-[min(12vw,calc(var(--hero-h)*0.09))] leading-none font-medium tracking-[-0.045em] uppercase sm:px-8 lg:absolute lg:top-[33.5%] lg:left-[23.5%] lg:mt-0 lg:px-0 lg:text-[min(6.4vw,calc(var(--hero-h)*0.11))]"
          style={d(200)}
        >
          <DepthText>
            <span className="ml-[2.6em] block whitespace-nowrap lg:ml-[17.5vw]">5&nbsp;Zone </span>
            <span className="block whitespace-nowrap">Không&nbsp;gian </span>
            <span className="ml-[2.6em] block whitespace-nowrap lg:ml-[17.5vw]">Concept</span>
          </DepthText>
        </h1>

        {/* Cột phải: đánh giá thật + 2 cơ sở */}
        <div
          className="hero-rise absolute top-[7%] right-[3%] left-[83%] hidden text-sm leading-relaxed lg:block"
          style={d(320)}
        >
          <p className="mt-3 text-ink-soft">
            {nb('Miễn phí đèn, loa, phông giấy. Tặng 1 giờ makeup khi book từ 2 giờ.')}
          </p>
        </div>

        {/* Khối giá + CTA */}
        <div className="px-5 pt-4 pb-6 sm:px-8 sm:pb-10 lg:absolute lg:top-[70%] lg:right-[39.5%] lg:left-[36%] lg:p-0">
          <div className="hero-rise" style={d(420)}>
            <div className="flex flex-wrap items-center justify-between gap-x-4">
              <p className="text-[1.0625rem] font-medium tracking-tight sm:text-xl">
                Từ <span className="text-wood-deep">{fromPrice.replace('/', ' / ')}</span>
              </p>
              <div className="text-sm lg:hidden">
                <RatingLink />
              </div>
            </div>
            <ul className="mt-1 flex flex-wrap gap-x-4 text-sm text-ink-soft lg:mt-2 lg:block lg:space-y-0.5">
              {locations.map((l) => (
                <li key={l.id} className="whitespace-nowrap">
                  <span className="font-medium text-charcoal">{l.shortName}</span> {l.zones.replace(' – ', '–')}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  )
}

/** Social proof: số liệu thật, dẫn sang Google Maps */
function RatingLink() {
  return (
    <a
      href={site.googleMapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${formatDecimal(site.rating.score)} sao, ${site.rating.count} đánh giá trên Google Maps`}
      className="inline-flex min-h-11 items-center gap-1.5 font-medium whitespace-nowrap underline-offset-4 hover:underline lg:-mt-3"
    >
      <Star className="size-3.5 text-wood" />
      {formatDecimal(site.rating.score)}
      <span className="font-normal text-ink-soft">· {site.rating.count} đánh giá</span>
    </a>
  )
}
