// Bảng giá + combo (F-05). Chỉ số liệu đã xác nhận trong phiếu.

import { zones } from './zones'

export const combo = {
  title: 'Combo giờ chụp + makeup',
  rule: 'Book từ 2 giờ',
  gift: 'Tặng 1 giờ makeup',
  minHours: 2,
}

export type PricePackage = {
  id: string
  /** Tên gói, tách sẵn 2 dòng */
  name: [string, string]
  includes: string[]
  /** null = chưa có giá, UI hiển thị "Liên hệ" */
  price: number | null
  unit?: string
  /** Thay cho giá khi gói là ưu đãi */
  highlight?: string
  cta: string
  image: string
  imageAlt: string
  /** Điểm giữ lại khi cắt ảnh (object-position) */
  imagePosition: string
}

export const pricePackages: PricePackage[] = [
  {
    id: 'zone-1',
    name: ['Zone 1', 'Studio trắng'],
    includes: ['Cơ sở Tân Bình', 'Đèn studio, softbox', 'Loa, bàn ủi hơi nước', 'Phông giấy nhiều màu'],
    price: zones.find((z) => z.slug === 'zone-1')?.pricePerHour ?? null,
    unit: 'giờ',
    cta: 'Đặt Zone 1',
    image: '/images/site/zones/zone-1.jpg',
    imageAlt: 'Zone 1 với phông trắng và hệ đèn softbox',
    imagePosition: '50% 45%',
  },
  {
    id: 'zone-2-5',
    name: ['Zone 2 – 5', 'Concept riêng'],
    includes: ['Tân Bình & Quận 10 (cũ)', '4 phong cách khác nhau', 'Đèn và phông giấy có sẵn', 'Báo giá theo ngày, giờ'],
    price: null, // TODO(data): giá/giờ Zone 2 – 5
    cta: 'Nhận báo giá',
    image: '/images/site/pricing/zone-4-red-door.jpg',
    imageAlt: 'Zone 4 với cửa đỏ đô, tường be và nắng xiên tự nhiên',
    imagePosition: '50% 42%',
  },
  {
    id: 'combo',
    name: ['Combo', 'Chụp + makeup'],
    includes: [combo.rule, 'Makeup ngay tại studio', 'Đèn và phông giấy có sẵn'],
    price: null,
    highlight: combo.gift,
    cta: 'Đặt combo',
    image: '/images/site/pricing/combo-makeup.jpg',
    imageAlt: 'Người mẫu trang điểm, đầm đen giữa hoa hồng trên phông canvas Set 029',
    imagePosition: '50% 14%',
  },
]

/** Dịch vụ kèm theo, hiển thị dưới 3 gói */
export const addOns: { item: string; detail: string; price: number; unit?: string }[] = [
  { item: 'Thảm / sàn màu', detail: '3,66m × 3m', price: 200000, unit: 'buổi' },
  { item: 'Phông giấy nhiều màu', detail: 'Dùng tại studio', price: 0 },
  { item: 'Đèn, loa, bàn ủi hơi nước, sào treo đồ', detail: 'Có sẵn mỗi buổi chụp', price: 0 },
]
