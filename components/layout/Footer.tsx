import Image from 'next/image'
import Container from '@/components/ui/Container'
import { locations } from '@/data/locations'
import { nav, site } from '@/data/site'
import { nb } from '@/lib/typography'

/** Section 9 – Footer (F-12). Nền đen than, padding 48px mobile / 64px desktop. */
export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <Container className="py-12 lg:py-16">
        <div className="grid gap-10 border-b border-cream/15 pb-10 lg:grid-cols-12 lg:gap-8 lg:pb-14">
          <div className="lg:col-span-5">
            <Image
              src={site.logo.light}
              alt={site.name}
              width={site.logo.width}
              height={site.logo.height}
              className="h-7 w-auto lg:h-9"
            />
            <p className="mt-6 max-w-[34rem] text-[0.9375rem] leading-relaxed text-cream/70">
              {nb(
                'Studio cho thuê theo giờ với 5 zone concept tại hai cơ sở: Zone 1 – 3 ở Tân Bình, Zone 4 – 5 ở Quận 10 (cũ), TP. Hồ Chí Minh. Miễn phí đèn, loa, phông giấy nhiều màu.',
              )}
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7 lg:gap-8">
            <div>
              <h3 className="text-sm font-medium text-cream/60">Cơ sở</h3>
              <ul className="mt-4 space-y-4">
                {locations.map((l) => (
                  <li key={l.id}>
                    <p className="font-medium">{l.name}</p>
                    <p className="text-sm text-cream/60">
                      {nb(`${l.zones} · ${l.address ?? 'Địa chỉ đang cập nhật'}`)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium text-cream/60">Liên hệ</h3>
              <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
                <li>
                  <a href={site.phoneTel} className="tabular-nums hover:text-white">
                    Hotline {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={site.zaloUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    Zalo {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    facebook.com/14concept
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium text-cream/60">Khám phá</h3>
              <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
                {nav.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="text-cream/85 hover:text-white">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-6 text-sm text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}. Studio cho thuê theo giờ tại TP. Hồ Chí Minh.</p>
          <a href="#top" className="inline-flex min-h-11 items-center hover:text-cream">
            Về đầu trang
          </a>
        </div>
      </Container>
    </footer>
  )
}
