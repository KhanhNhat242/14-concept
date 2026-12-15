// 5 zone concept. Nguồn: docs/REQUIREMENTS.md mục 3.1 + ảnh khách gửi (ảnh có nhãn "ZONE x").
// Giá đã xác nhận: chỉ Zone 1 (200.000đ/giờ). Còn lại để null → hiển thị "Liên hệ".

import type { LocationId } from './locations'

export type ZoneSlug = 'zone-1' | 'zone-2' | 'zone-3' | 'zone-4' | 'zone-5'

export type Zone = {
  slug: ZoneSlug
  name: string
  locationId: LocationId
  /** Phong cách nhận diện từ ảnh có nhãn zone – TODO(data): khách xác nhận tên gọi */
  style: string
  areaM2: number | null
  lighting: string | null
  pricePerHour: number | null
  image: string
  imageAlt: string
  openedAt?: string
  isNew?: boolean
}

export const zones: Zone[] = [
  {
    slug: 'zone-1',
    name: 'Zone 1',
    locationId: 'tan-binh',
    style: 'Studio trắng, hệ đèn chuyên nghiệp',
    areaM2: null, // TODO(data): diện tích
    lighting: 'Đèn studio, softbox',
    pricePerHour: 200000,
    image: '/images/site/zones/zone-1.jpg',
    imageAlt: 'Zone 1 – studio trắng với hệ đèn softbox',
  },
  {
    slug: 'zone-2',
    name: 'Zone 2',
    locationId: 'tan-binh',
    style: 'Vintage, tường vàng cổ điển',
    areaM2: null,
    lighting: 'Đèn sàn ấm và cửa sổ gỗ',
    pricePerHour: null, // TODO(data): giá/giờ
    image: '/images/site/zones/zone-2.jpg',
    imageAlt: 'Zone 2 – góc vintage tường vàng, ghế bành và đèn sàn',
  },
  {
    slug: 'zone-3',
    name: 'Zone 3',
    locationId: 'tan-binh',
    style: 'Vách gỗ ấm, cửa kính lớn',
    areaM2: null,
    lighting: 'Ánh sáng tự nhiên qua cửa kính',
    pricePerHour: null,
    image: '/images/site/zones/zone-3.jpg',
    imageAlt: 'Zone 3 – bức tường trắng đón nắng xiên qua khung cửa kính',
  },
  {
    slug: 'zone-4',
    name: 'Zone 4',
    locationId: 'quan-10',
    style: 'Gỗ, gạch mosaic, cửa đỏ',
    areaM2: null,
    lighting: 'Nắng tự nhiên, rèm đen',
    pricePerHour: null,
    image: '/images/site/zones/zone-4.jpg',
    imageAlt: 'Zone 4 – ghế nhung đỏ, vách gỗ và sofa da đen',
    openedAt: '2026-06',
  },
  {
    slug: 'zone-5',
    name: 'Zone 5',
    locationId: 'quan-10',
    style: 'Tối giản trắng, thảm navy',
    areaM2: null,
    lighting: 'Ánh sáng tự nhiên, nhiều cửa sổ',
    pricePerHour: null,
    image: '/images/site/zones/zone-5.jpg',
    imageAlt: 'Zone 5 – không gian trắng với thảm navy và cửa ô kính',
    openedAt: '2026-12',
    isNew: true,
  },
]
