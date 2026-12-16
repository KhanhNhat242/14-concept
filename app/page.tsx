import Footer from '@/components/layout/Footer'
import FloatingContact from '@/components/layout/FloatingContact'
import Header from '@/components/layout/Header'
import Backdrops from '@/components/sections/Backdrops'
import Booking from '@/components/sections/Booking'
import Hero from '@/components/sections/Hero'
import Locations from '@/components/sections/Locations'
import Lookbook from '@/components/sections/Lookbook'
import ReviewsFaq from '@/components/sections/ReviewsFaq'
import Usp from '@/components/sections/Usp'
import Zones from '@/components/sections/Zones'
import { locations } from '@/data/locations'
import { site } from '@/data/site'

// F-13: dữ liệu cấu trúc LocalBusiness cho 2 cơ sở (địa chỉ chi tiết: TODO(data))
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.facebookUrl,
  telephone: '+84899473747',
  sameAs: [site.facebookUrl],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: site.rating.score,
    reviewCount: site.rating.count,
  },
  department: locations.map((l) => ({
    '@type': 'LocalBusiness',
    name: `${site.name} – ${l.name}`,
    telephone: '+84899473747',
    priceRange: 'Từ 200.000đ/giờ',
    address: {
      '@type': 'PostalAddress',
      ...(l.address ? { streetAddress: l.address } : {}),
      addressLocality: l.shortName,
      addressRegion: 'TP. Hồ Chí Minh',
      addressCountry: 'VN',
    },
  })),
}

/** Trang chủ – 9 section theo hành trình ra quyết định (REQUIREMENTS mục 7, F-11). */
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Header />
      <main>
        <Hero />
        <Usp />
        <Zones />
        <Backdrops />
        {/* <Lookbook /> */}
        <ReviewsFaq />
        <Booking />
        <Locations />
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
