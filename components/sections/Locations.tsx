import Image from 'next/image'
import type { CSSProperties } from 'react'
import Container from '@/components/ui/Container'
import { buttonClass } from '@/components/ui/Button'
import ContactLink from '@/components/ui/ContactLink'
import SectionHeading from '@/components/ui/SectionHeading'
import { ArrowUpRight, Car, Pin, Zalo } from '@/components/ui/Icons'
import { locations } from '@/data/locations'
import { site } from '@/data/site'
import { nb } from '@/lib/typography'

/**
 * Section 8 – 2 cơ sở & đậu xe (F-06). Nền trắng sáng, padding 60 / 96px.
 * TODO(data): khi có địa chỉ + link Maps từng cơ sở → thêm Google Maps embed cho mỗi thẻ.
 */
export default function Locations() {
  return (
    <section id="lien-he" aria-labelledby="locations-title" className="bg-paper py-15 lg:py-24">
      <Container>
        <SectionHeading
          id="locations-title"
          title="Hai cơ sở, dễ tìm và có chỗ đậu xe"
          aside={
            <div>
              <p className="max-w-[36rem] text-lead text-ink-soft">
                {nb('Zone 1–3 tại Tân Bình, Zone 4–5 tại Quận 10 (cũ). Thuận tiện cho khách ở Tân Phú, Phú Nhuận, Gò Vấp.')}
              </p>
              <a
                href={site.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass('primary', 'mt-6')}
              >
                Chỉ đường trên Google Maps
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          }
        />

        <ul className="grid gap-5 md:grid-cols-2 lg:gap-8">
          {locations.map((l, i) => (
            <li
              key={l.id}
              data-reveal="up"
              style={{ '--reveal-delay': `${i * 120}ms` } as CSSProperties}
              className="flex flex-col overflow-hidden rounded-md border border-line bg-cream"
            >
              <div className="relative aspect-3/2 xl:aspect-16/9">
                <Image
                  src={l.image}
                  alt={`Không gian ${l.name}`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-5 p-5 sm:p-7 lg:flex-row lg:items-end lg:justify-between xl:p-9">
                <div>
                  <h3 className="text-h3 font-semibold">{l.name}</h3>
                  <p className="mt-1 text-[0.9375rem] font-medium text-wood-deep">{l.zones}</p>
                  <ul className="mt-4 space-y-2.5 text-[0.9375rem] text-ink-soft">
                    <li className="flex gap-2.5">
                      <Pin className="mt-0.5 size-4.5 shrink-0 text-charcoal" />
                      {l.address ?? 'Địa chỉ chi tiết đang cập nhật'}
                    </li>
                    <li className="flex gap-2.5">
                      <Car className="mt-0.5 size-4.5 shrink-0 text-charcoal" />
                      {l.parking ?? 'Chỗ đậu ô tô: báo trước khi đến'}
                    </li>
                  </ul>
                </div>
                <ContactLink
                  channel="zalo"
                  className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start border-b border-charcoal/40 text-[0.9375rem] font-medium transition-colors duration-150 hover:border-charcoal active:opacity-80 lg:self-auto"
                >
                  <Zalo className="size-6 text-navy" />
                  Nhận định vị qua Zalo
                </ContactLink>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
