import Image from 'next/image'
import type { CSSProperties } from 'react'
import { usps, type UspIcon } from '@/data/usp'
import { nb } from '@/lib/typography'

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties

const details: UspIcon[] = ['canvas', 'light', 'makeup', 'parking']

/** Thanh điều hướng 3 đoạn vát chéo, đậm dần về phía CTA đặt lịch */
const links = [
  { label: 'Xem 5 Zone', href: '#khong-gian', tone: 'bg-ink-soft' },
  { label: 'Phông nền', href: '#phong-nen', tone: 'bg-charcoal' },
  { label: 'Đặt lịch', href: '#dat-lich', tone: 'bg-navy' },
]

/**
 * Section 2 – 6 điểm mạnh & ưu đãi. Bố cục hồ sơ tạp chí: tiêu đề góc trái chạm vào
 * dải ảnh màu cắt chéo, nội dung ở cột phải, thanh 3 đoạn vát chéo đè lên chân ảnh.
 * Desktop: cả khối (và dải ảnh) cao vừa phần màn hình dưới header 72px, tối thiểu 560px, tối đa 1000px.
 * Mobile/tablet: xếp dọc, ảnh là khung chữ nhật đứng 4:5 (không cắt chéo), giữ thanh vát.
 */
export default function Usp() {
  const byIcon = Object.fromEntries(usps.map((u) => [u.icon, u])) as Record<UspIcon, (typeof usps)[number]>

  return (
    <section aria-labelledby="usp-title" className="overflow-hidden bg-paper">
      <div className="relative mx-auto w-full max-w-[2200px] px-5 py-16 sm:px-8 lg:flex lg:min-h-[clamp(560px,calc(100svh-72px),1000px)] lg:flex-col lg:px-12 lg:pt-24 lg:pb-16 xl:px-16 2xl:px-24">
        <h2
          id="usp-title"
          data-reveal="up"
          className="relative z-10 text-center text-[clamp(1.875rem,1.25rem+2vw,4rem)] leading-[1.12] font-semibold tracking-[-0.03em] lg:absolute lg:top-24 lg:text-left lg:text-[clamp(1.75rem,2.8vw,3.75rem)]"
        >
          {/* Vệt sáng lướt qua chữ, chạy liền mạch trên cả 3 dòng */}
          <span className="shiny-text mx-auto lg:mx-0">
            <span className="block">Một thương hiệu, </span>
            <span className="block">nhiều không gian </span>
            <span className="block">để sáng tạo</span>
          </span>
        </h2>

        {/* Mobile/tablet: khung chữ nhật đứng. Desktop: dải ảnh cắt chéo. Giữ nguyên màu gốc */}
        <div
          data-reveal="blur"
          className="relative mx-auto mt-6 aspect-[4/5] max-w-[32rem] lg:absolute lg:inset-y-0 lg:left-[10%] lg:mx-0 lg:mt-0 lg:aspect-auto lg:w-[48%] lg:max-w-none"
        >
          <div className="group absolute inset-0 overflow-hidden rounded-[6px] bg-sand lg:rounded-none lg:[clip-path:polygon(36%_0,100%_0,64%_100%,0_100%)]">
            {/* Rê chuột: phóng nhẹ. Đặt ở lớp bọc vì ảnh đã dùng transform cho reveal-zoom.
                Mobile/tablet: nới sang trái 19% để cắt mảng tường xám mờ ở mép trái ảnh gốc */}
            <div className="absolute inset-y-0 right-0 -left-[19%] transition-[scale] duration-700 ease-(--ease-editorial) motion-safe:group-hover:scale-[1.06] lg:left-0">
              <Image
                src="/images/site/usp/zone-4.jpg"
                alt="Zone 4 tại 14 Concept: vách gạch mosaic, bục trắng và nắng tự nhiên trên sàn"
                fill
                sizes="(min-width: 1024px) 48vw, (min-width: 560px) 610px, 115vw"
                className="reveal-zoom object-cover object-[50%_60%] lg:object-[50%_35%]"
              />
            </div>
          </div>
        </div>

        {/* Cột nội dung */}
        <div className="relative z-10 mt-8 lg:mt-0 lg:ml-[57%] lg:flex lg:flex-1 lg:flex-col">
          <div className="mt-8 lg:my-auto lg:py-10">
            <div data-reveal="up" style={delay(90)}>
              <h3 className="text-h3 font-semibold">{nb(byIcon.zones.title)}</h3>
              <p className="mt-3 max-w-[40rem] leading-relaxed text-ink-soft 2xl:text-lg">{nb(byIcon.zones.body)}</p>
            </div>

            <ul className="mt-7 grid gap-x-8 gap-y-2 border-t border-line pt-4 sm:grid-cols-2 lg:gap-x-6 xl:gap-x-10">
              {details.map((key, i) => (
                <li key={key} data-reveal="up" style={delay(160 + i * 70)}>
                  {/* Rê chuột: kẻ chân chạy từ trái sang phải, rời chuột thì rút tiếp về bên phải */}
                  <h3 className="relative py-3 font-semibold tracking-[-0.01em] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-right after:scale-x-0 after:bg-navy after:transition-[scale] after:duration-500 after:ease-(--ease-editorial) hover:after:origin-left hover:after:scale-x-100 motion-reduce:after:transition-none 2xl:text-lg">
                    {nb(byIcon[key].title)}
                  </h3>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Thanh vát chéo: các đoạn chồng mép 1rem để khít nhau. Dùng reveal "blur" (dịch ít) vì thanh nằm sát đáy màn hình,
            dịch 40px như "up" thì chưa đủ điều kiện hiện khi khối vừa khít màn hình */}
        <nav
          aria-label="Đi nhanh tới nội dung chính"
          data-reveal="blur"
          style={delay(200)}
          className="relative z-10 mt-10 lg:mt-0 lg:ml-[19%]"
        >
          <ul className="flex">
            {links.map((l, i) => (
              <li key={l.href} className={`flex-1 ${i > 0 ? '-ml-4' : ''}`}>
                <a
                  href={l.href}
                  className={`flex min-h-13 items-center justify-center px-5 text-sm font-medium whitespace-nowrap text-cream transition-[filter] duration-200 [clip-path:polygon(1rem_0,100%_0,calc(100%-1rem)_100%,0_100%)] hover:brightness-125 focus-visible:-outline-offset-6! focus-visible:outline-cream! active:brightness-90 sm:text-[0.9375rem] ${l.tone}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
