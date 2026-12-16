import Image from 'next/image'
import Container from '@/components/ui/Container'
import { ArrowRight } from '@/components/ui/Icons'
import { addOns, pricePackages, type PricePackage } from '@/data/pricing'
import { site } from '@/data/site'
import { formatPrice } from '@/lib/format'
import { nb } from '@/lib/typography'

/**
 * Bảng giá + combo (F-05), nằm trong section Zones. Bố cục poster: tiêu đề 2 dòng mảnh/đậm căn giữa,
 * tab "Đặt lịch" treo mép trên, 3 thẻ tối so le trái – phải đè lên ảnh tràn mép đối diện.
 */
export default function Pricing() {
  return (
    <div id="bang-gia" aria-labelledby="pricing-title" role="region" className="mt-8 scroll-mt-16 lg:mt-12 lg:scroll-mt-18">
      <Container>
        <div className="relative border-t border-line pt-6 lg:pt-8">
          <div data-reveal="up" className="text-center">
            <h3
              id="pricing-title"
              className="text-[clamp(2.5rem,1rem+6.2vw,7.5rem)] leading-[1.04] tracking-[-0.045em]"
            >
              <span className="block font-normal">Bảng giá </span>
              <span className="block font-extrabold">thuê studio</span>
            </h3>
            <p className="mt-4 text-sm text-ink-soft lg:mt-6 lg:text-lg">
              Lookbook / Sản phẩm / Video /&nbsp;Chân&nbsp;dung
            </p>
          </div>
        </div>
      </Container>

      <ul className="relative mx-auto mt-8 max-w-[2200px] space-y-6 overflow-x-clip px-5 sm:px-8 lg:mt-12 lg:space-y-0 lg:px-12 xl:px-16 2xl:px-24">
        {pricePackages.map((p, i) => (
          <PackageRow key={p.id} pkg={p} flipped={i % 2 === 1} first={i === 0} />
        ))}
      </ul>

    </div>
  )
}

/**
 * Một gói: ảnh cao hơn thẻ và tràn mép, thẻ đè lên cạnh trong của ảnh.
 * Desktop: hàng sau kéo lên 5rem để ảnh hai bên gối nhau như xếp gạch.
 */
function PackageRow({ pkg, flipped, first }: { pkg: PricePackage; flipped: boolean; first: boolean }) {
  return (
    <li className={`relative pt-36 sm:pt-52 lg:pt-28 lg:pb-14 ${first ? '' : 'lg:-mt-20'}`}>
      <div
        data-reveal={flipped ? 'left' : 'right'}
        className={`absolute top-0 h-52 w-[68%] overflow-hidden bg-sand sm:h-72 lg:inset-y-0 lg:h-auto lg:w-[46%] ${
          flipped
            ? '-left-5 rounded-r-md sm:-left-8 lg:-left-12 xl:-left-16 2xl:-left-24'
            : '-right-5 rounded-l-md sm:-right-8 lg:-right-12 xl:-right-16 2xl:-right-24'
        }`}
      >
        <Image
          src={pkg.image}
          alt={pkg.imageAlt}
          fill
          sizes="(min-width: 1024px) 44vw, 68vw"
          className="reveal-zoom object-cover"
          style={{ objectPosition: pkg.imagePosition }}
        />
      </div>

      <div
        data-reveal="up"
        className={`relative z-10 grid min-h-56 w-[92%] grid-cols-[auto_1fr] grid-rows-[1fr_auto] items-end gap-x-2 gap-y-4 rounded-md bg-charcoal p-5 text-cream sm:w-[80%] sm:p-8 lg:min-h-72 lg:w-[62%] lg:p-10 xl:p-12 ${
          flipped ? 'ml-auto' : ''
        }`}
      >
        <h4 className="col-span-2 self-start text-[clamp(1.5rem,1rem+1.8vw,3rem)] leading-[1.1] font-normal tracking-[-0.035em] sm:col-span-1">
          <span className="block whitespace-nowrap">{pkg.name[0]} </span>
          <span className="block whitespace-nowrap text-cream/70">{pkg.name[1]}</span>
        </h4>
        <ul className="col-span-2 space-y-0.5 text-right text-sm leading-relaxed text-cream/80 sm:col-span-1 sm:text-base 2xl:text-lg">
          {pkg.includes.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <a
          href="#dat-lich"
          className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium whitespace-nowrap underline decoration-cream/40 underline-offset-[6px] transition-[text-decoration-color,transform] duration-200 hover:decoration-cream active:scale-[0.98] lg:text-base"
        >
          {pkg.cta}
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>

      </div>
    </li>
  )
}
