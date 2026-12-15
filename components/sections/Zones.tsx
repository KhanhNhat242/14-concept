import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { combo, priceRows } from '@/data/pricing'
import { formatPrice } from '@/lib/format'
import { nb } from '@/lib/typography'
import ZoneGrid from './ZoneGrid'

/** Section 3 – 5 Zone concept (F-01) + Bảng giá nhanh & combo (F-05). Nền kem, padding 72 / 120px. */
export default function Zones() {
  return (
    <section id="khong-gian" aria-labelledby="zones-title" className="bg-cream py-18 lg:py-30">
      <Container>
        <SectionHeading
          id="zones-title"
          title="Năm zone concept, chọn khung hình bạn cần"
          intro="Mỗi zone một phong cách riêng. Zone 1–3 ở Tân Bình, Zone 4–5 ở Quận 10 (cũ). Zone 5 vừa mở tháng 12/2026."
        />

        <ZoneGrid />

        {/* Bảng giá nhanh */}
        <div
          id="bang-gia"
          className="mt-14 grid scroll-mt-24 gap-8 border-t border-line pt-10 lg:mt-20 lg:grid-cols-12 lg:gap-8 lg:pt-14"
        >
          <div data-reveal="up" className="lg:col-span-5 xl:col-span-4">
            <h3 className="text-h3 font-semibold">{nb('Giá rõ ràng, thiết bị đã bao gồm')}</h3>
            <div className="mt-6 rounded-md bg-navy p-6 text-cream sm:p-7">
              <p className="text-sm font-medium text-cream/70">{combo.title}</p>
              <p className="mt-4 text-[clamp(1.5rem,1.1rem+1vw,2.25rem)] leading-tight font-semibold tracking-tight">
                {combo.rule}
                <span className="block text-cream/80">{combo.gift}</span>
              </p>
              <a
                href="#dat-lich"
                className="mt-6 inline-flex min-h-11 items-center border-b border-cream/40 text-[0.9375rem] font-medium hover:border-cream"
              >
                Đặt combo ngay
              </a>
            </div>
          </div>

          <div data-reveal="up" className="lg:col-span-7 xl:col-span-7 xl:col-start-6">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Bảng giá thuê studio và dịch vụ kèm theo</caption>
              <thead>
                <tr className="border-b border-charcoal/80 text-xs uppercase tracking-[0.16em] text-ink-soft">
                  <th scope="col" className="pb-3 font-medium">Hạng mục</th>
                  <th scope="col" className="pb-3 text-right font-medium">Giá</th>
                </tr>
              </thead>
              <tbody>
                {priceRows.map((r) => (
                  <tr key={r.item} className="border-b border-line">
                    <th scope="row" className="py-4 pr-4 align-top font-normal sm:py-5">
                      <span className="block text-base font-medium sm:text-[1.0625rem]">{nb(r.item)}</span>
                      {r.detail && <span className="mt-0.5 block text-sm text-ink-soft">{r.detail}</span>}
                    </th>
                    <td
                      className={`py-4 text-right align-top text-base font-medium whitespace-nowrap sm:py-5 sm:text-[1.0625rem] ${
                        r.price === 0 ? 'text-wood-deep' : ''
                      }`}
                    >
                      {formatPrice(r.price, r.unit)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm text-ink-soft">
              {nb('Giá Zone 2 – Zone 5 được báo trực tiếp khi bạn chọn ngày và khung giờ.')}
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
