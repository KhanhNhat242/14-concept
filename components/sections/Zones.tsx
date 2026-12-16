import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Pricing from './Pricing'
import ZoneCarousel from './ZoneCarousel'

/** Section 3 – 5 Zone concept (F-01, carousel ghim theo cuộn) + Bảng giá & combo (F-05). Nền kem, padding 32 / 48px. */
export default function Zones() {
  return (
    <section id="khong-gian" aria-labelledby="zones-title" className="bg-cream py-8 lg:py-12">
      <Container>
        <SectionHeading
          id="zones-title"
          layout="center"
          title="Năm zone concept, chọn khung hình bạn cần"
        />
        <ZoneCarousel />
      </Container>
      <Pricing />
    </section>
  )
}
