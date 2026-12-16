// Thông tin chung của 14 Concept. Nguồn: docs/REQUIREMENTS.md mục 1.
// Chỉ sửa giá trị ở đây, không hard-code trong component (rule R2).

export const site = {
  name: '14 Concept',
  tagline: 'Studio cho thuê theo giờ tại TP. Hồ Chí Minh',
  phoneDisplay: '0899 473 747',
  phoneTel: 'tel:+84899473747',
  zaloUrl: 'https://zalo.me/0899473747',
  facebookUrl: 'https://www.facebook.com/14concept',
  // TODO(data): xác nhận username Messenger chính xác của Page
  messengerUrl: 'https://m.me/14concept',
  googleMapsUrl: 'https://maps.app.goo.gl/Pt3ax7mKFaGuYLKf7',
  rating: { score: 4.7, count: 31, source: 'Google Maps' },
  // Lời khen thường gặp trong đánh giá (phiếu yêu cầu, mục USP)
  praise: ['Sạch sẽ', 'Nhiệt tình', 'Nhiều concept'],
  // TODO(data): giờ mở cửa – nằm trong Google Doc nội dung của khách
  openingHours: null as string | null,
  logo: {
    dark: '/images/site/brand/logo-dark.png',
    light: '/images/site/brand/logo-light.png',
    width: 707,
    height: 140,
  },
} as const

/** Thứ tự phải khớp thứ tự các khối trên trang chủ. Dùng cho header, menu mobile và footer. */
export const nav = [
  { label: 'Không gian 5 Zone', href: '#khong-gian' },
  { label: 'Bảng giá', href: '#bang-gia' },
  { label: 'Phông nền & Thảm', href: '#phong-nen' },
  { label: 'Đặt lịch', href: '#dat-lich' },
  { label: 'Liên hệ', href: '#lien-he' },
] as const
