import Container from '@/components/ui/Container'
import { buttonClass } from '@/components/ui/Button'
import ContactLink from '@/components/ui/ContactLink'
import SectionHeading from '@/components/ui/SectionHeading'
import { ArrowUpRight } from '@/components/ui/Icons'
import { nb } from '@/lib/typography'
import BackdropLibrary from './BackdropLibrary'

/** Section 4 – Thư viện phông nền & thảm (F-04). Nền trắng sáng, padding 32 / 48px. */
export default function Backdrops() {
  return (
    <section id="phong-nen" aria-labelledby="backdrops-title" className="bg-paper py-8 lg:py-12">
      <Container>
        <SectionHeading
          id="backdrops-title"
          layout="center"
          title="Kho phông canvas vẽ tay và thảm màu"
        />

        <BackdropLibrary />

      </Container>
    </section>
  )
}
