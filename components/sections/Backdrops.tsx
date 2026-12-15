import Container from '@/components/ui/Container'
import { buttonClass } from '@/components/ui/Button'
import ContactLink from '@/components/ui/ContactLink'
import SectionHeading from '@/components/ui/SectionHeading'
import { ArrowUpRight } from '@/components/ui/Icons'
import { nb } from '@/lib/typography'
import BackdropLibrary from './BackdropLibrary'

/** Section 4 – Thư viện phông nền & thảm (F-04). Nền trắng sáng, padding 72 / 112px. */
export default function Backdrops() {
  return (
    <section id="phong-nen" aria-labelledby="backdrops-title" className="bg-paper py-18 lg:py-28">
      <Container>
        <SectionHeading
          id="backdrops-title"
          title="Kho phông canvas vẽ tay và thảm màu"
          intro="Miễn phí phông giấy nhiều màu khi thuê studio. Hơn 20 phông canvas vẽ tay, bán và cho thuê toàn quốc."
        />

        <BackdropLibrary />

        <div
          data-reveal="up"
          className="mt-10 flex flex-col gap-5 rounded-md border border-line bg-cream p-6 sm:p-8 lg:mt-14 lg:flex-row lg:items-center lg:justify-between lg:p-10"
        >
          <div className="max-w-[40rem]">
            <p className="text-h3 font-semibold">{nb('20+ phông canvas, cập nhật liên tục')}</p>
            <p className="mt-2 text-ink-soft">
              {nb('Nhắn Zalo để nhận catalog đầy đủ, mã phông và báo giá thuê hoặc mua giao toàn quốc.')}
            </p>
          </div>
          <ContactLink channel="zalo" className={buttonClass('primary', 'self-start lg:self-auto')}>
            Nhận catalog qua Zalo
            <ArrowUpRight className="size-4" />
          </ContactLink>
        </div>
      </Container>
    </section>
  )
}
