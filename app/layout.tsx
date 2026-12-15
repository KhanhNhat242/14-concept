import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro } from 'next/font/google'
import './globals.css'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { Suspense } from 'react'
import AntdProvider from '@/components/providers/AntdProvider'
import FacebookPixel from '@/components/analytics/FacebookPixel'
import RevealObserver from '@/components/ui/RevealObserver'
import { site } from '@/data/site'
import { colors } from '@/lib/tokens'

const beVietnam = Be_Vietnam_Pro({
  variable: '--font-be-vietnam',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
const description =
  'Cho thuê studio chụp ảnh theo giờ tại TP.HCM: 5 zone concept ở Tân Bình và Quận 10 (cũ), từ 200.000đ/giờ, miễn phí đèn và phông giấy, kho 20+ phông canvas vẽ tay.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | Studio cho thuê theo giờ tại TP.HCM`,
    template: `%s | ${site.name}`,
  },
  description,
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: site.name,
    title: `${site.name} – 5 zone studio concept tại TP.HCM`,
    description,
    images: [{ url: '/images/site/hero/hero-main.jpg', width: 2048, height: 2048, alt: 'Zone 3 tại 14 Concept' }],
  },
}

export const viewport: Viewport = {
  themeColor: colors.cream,
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" className={`${beVietnam.variable} antialiased`}>
      <body className="min-h-full">
        <Suspense fallback={null}>
          <AntdRegistry layer>
            <AntdProvider>{children}</AntdProvider>
          </AntdRegistry>
        </Suspense>
        <RevealObserver />
        <FacebookPixel />
      </body>
    </html>
  )
}
