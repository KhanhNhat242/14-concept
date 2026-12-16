import Image from 'next/image'
import Container from '@/components/ui/Container'
import ContactLink from '@/components/ui/ContactLink'
import ReflectiveCard from '@/components/ui/ReflectiveCard'
import SectionHeading from '@/components/ui/SectionHeading'
import { Phone } from '@/components/ui/Icons'
import { site } from '@/data/site'
import BookingFormLoader from './BookingFormLoader'


/** Section 7 – Form đặt lịch & lịch trống (F-02, F-03). Nền kem, padding 32 / 48px. */
export default function Booking() {
  return (
    <section id="dat-lich" aria-labelledby="booking-title" className="bg-cream py-8 lg:py-12">
      <Container>
        <SectionHeading
          id="booking-title"
          title="Đặt lịch giữ zone chỉ trong vài bước"
          intro="Chọn zone, ngày và khung giờ còn trống, để lại số điện thoại. 14 Concept sẽ gọi lại xác nhận lịch cho bạn."
        />

        <div id="dat-lich-form" className="grid scroll-mt-24 gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Ảnh không gian + lối tắt gọi điện */}
          <aside data-reveal="up" className="lg:col-span-5 xl:col-span-4">
            <div className="lg:sticky lg:top-24">
              <ReflectiveCard
                className="aspect-4/3 sm:aspect-16/9 lg:aspect-4/5"
                contentClassName="h-full"
                photo={
                  <Image
                    src="/images/site/booking/zone-4-wood.jpg"
                    alt="Zone 4 tại 14 Concept: vách gỗ, bục gạch mosaic và nắng tự nhiên"
                    fill
                    sizes="(min-width: 1024px) 34vw, 100vw"
                    className="object-cover"
                  />
                }
              >
                <div className="absolute inset-0 bg-linear-to-t from-charcoal/90 via-charcoal/30 to-transparent" />
                <div data-dark className="absolute inset-x-0 bottom-0 p-5 text-cream sm:p-7">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <span className="text-cream/90">Cần gấp hoặc muốn hỏi trước?</span>
                    <ContactLink channel="phone" className="inline-flex min-h-11 items-center gap-2 font-medium tabular-nums">
                      <Phone className="size-4" />
                      {site.phoneDisplay}
                    </ContactLink>
                  </div>
                </div>
              </ReflectiveCard>
            </div>
          </aside>

          <div className="lg:col-span-7 xl:col-span-8">
            <BookingFormLoader />
          </div>
        </div>
      </Container>
    </section>
  )
}
