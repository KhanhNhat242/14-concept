import type { CSSProperties } from 'react'
import Container from '@/components/ui/Container'
import ReflectiveCard from '@/components/ui/ReflectiveCard'
import SectionHeading from '@/components/ui/SectionHeading'
import { ArrowUpRight, Plus, Star } from '@/components/ui/Icons'
import { faqs } from '@/data/faq'
import { site } from '@/data/site'
import { formatDecimal } from '@/lib/format'
import { nb } from '@/lib/typography'

/** Section 6 – Đánh giá 4,7★ & FAQ (F-09). Nền trắng sáng, padding dưới 32 / 48px; không padding trên vì cùng nền với section phông nền. */
export default function ReviewsFaq() {
  const { score, count, source } = site.rating
  const percent = `${(score / 5) * 100}%`

  return (
    <section id="hoi-dap" aria-labelledby="faq-title" className="bg-paper pb-8 lg:pb-12">
      <Container>
        <SectionHeading
          id="faq-title"
          title="Khách hài lòng, quy trình đặt lịch rõ ràng"
          intro="Giải đáp nhanh về cách book lịch, đặt cọc, đổi giờ và ưu đãi makeup trước khi bạn đến studio."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Khối uy tín: tấm kim loại đen phản chiếu không gian Zone 4 */}
          <div data-reveal="up" className="lg:col-span-5 xl:col-span-4">
            <ReflectiveCard
              reflection="/images/site/reviews/reflection.jpg"
              shine={0.4}
              glare={0.25}
              className="h-full"
              contentClassName="flex h-full flex-col justify-between p-7 text-cream sm:p-9 xl:p-11"
            >
              <div>
                <p className="text-sm font-medium text-cream">{source}</p>
                <p className="mt-6 flex items-end gap-4">
                  <span className="text-[clamp(4.5rem,3rem+5vw,8rem)] leading-[0.85] font-semibold tracking-[-0.05em]">
                    {formatDecimal(score)}
                  </span>
                  <span className="pb-2 text-cream/90">/ 5</span>
                </p>
                <div className="relative mt-5 inline-flex" role="img" aria-label={`${formatDecimal(score)} trên 5 sao`}>
                  <span className="flex gap-1 text-cream/20">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className="size-6" />
                    ))}
                  </span>
                  <span className="absolute inset-y-0 left-0 flex gap-1 overflow-hidden text-gold" style={{ width: percent }}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className="size-6 shrink-0" />
                    ))}
                  </span>
                </div>
                <p className="mt-3 text-cream/90">{count} đánh giá trên Google Maps</p>
              </div>

              <div className="mt-10">
                <p className="text-sm text-cream">Khách thường khen</p>
                <ul className="mt-3 divide-y divide-cream/15 border-y border-cream/15">
                  {site.praise.map((p) => (
                    <li key={p} className="py-2.5 text-[0.9375rem]">
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={site.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex min-h-11 items-center gap-2 border-b border-cream/40 text-[0.9375rem] font-medium transition-colors duration-150 hover:border-cream active:opacity-80"
                >
                  Xem đánh giá trên Google Maps
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </ReflectiveCard>
          </div>

          {/* FAQ dạng accordion (details/summary – hoạt động cả khi chưa có JS) */}
          <div className="lg:col-span-7 xl:col-span-7 xl:col-start-6">
            <ul className="border-t border-charcoal/80">
              {faqs.map((f, i) => (
                <li
                  key={f.q}
                  data-reveal="up"
                  style={{ '--reveal-delay': `${i * 90}ms` } as CSSProperties}
                  className="border-b border-line"
                >
                  <details className="group" open={i === 0}>
                    <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-6 rounded-sm py-5 transition-colors duration-150 hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy sm:py-7">
                      <span className="text-[1.0625rem] font-medium sm:text-xl">{nb(f.q)}</span>
                      <span className="faq-icon flex size-10 shrink-0 items-center justify-center rounded-full border border-ink-soft/40 transition-[transform,background-color,border-color,color] duration-200 group-hover:border-navy group-open:border-navy group-open:bg-navy group-open:text-white motion-reduce:transition-none">
                        <Plus className="size-4" />
                      </span>
                    </summary>
                    <p className="max-w-[38rem] pb-6 text-ink-soft sm:pb-8 sm:text-[1.0625rem]">
                      {nb(f.a)}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}