// Bảng giá nhanh + combo (F-05). Chỉ số liệu đã xác nhận trong phiếu.

export type PriceRow = { item: string; detail?: string; price: number | null; unit?: string; note?: string }

export const priceRows: PriceRow[] = [
  { item: 'Zone 1', detail: 'Studio trắng · Tân Bình', price: 200000, unit: 'giờ' },
  // TODO(data): giá/giờ Zone 2 – 5
  { item: 'Zone 2 – Zone 5', detail: 'Tân Bình & Quận 10 (cũ)', price: null },
  { item: 'Thảm / sàn màu', detail: '3,66m × 3m', price: 200000, unit: 'buổi' },
  { item: 'Phông giấy nhiều màu', detail: 'Dùng tại studio', price: 0 },
  { item: 'Đèn, loa, bàn ủi hơi nước, sào treo đồ', detail: 'Có sẵn mỗi buổi chụp', price: 0 },
]

export const combo = {
  title: 'Combo giờ chụp + makeup',
  rule: 'Book từ 2 giờ',
  gift: 'Tặng 1 giờ makeup',
  minHours: 2,
}
