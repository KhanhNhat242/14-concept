// Thư viện phông nền & thảm (F-04). Nguồn: ảnh catalog khách gửi + REQUIREMENTS mục 3.2, 3.3.

export type ColorGroup = 'trang-xam' | 'nau-be' | 'do' | 'tim' | 'xanh'
export type Availability = 'studio-free' | 'studio-rent' | 'nationwide'

export const colorGroups: { id: ColorGroup | 'all'; label: string; dot?: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'trang-xam', label: 'Trắng & Xám', dot: '#D9D6D0' },
  { id: 'nau-be', label: 'Nâu & Be', dot: '#A88462' },
  { id: 'do', label: 'Đỏ', dot: '#7A1F24' },
  { id: 'tim', label: 'Tím', dot: '#5B3550' },
  { id: 'xanh', label: 'Xanh', dot: '#2F5634' },
]

export const availabilityLabels: Record<Availability, string> = {
  'studio-free': 'Miễn phí tại studio',
  'studio-rent': 'Thuê tại studio',
  nationwide: 'Thuê/Bán toàn quốc',
}

export type CanvasBackdrop = {
  kind: 'canvas'
  id: string
  name: string
  codes: string[]
  colorGroups: ColorGroup[]
  price: number | null // TODO(data): giá thuê/bán từng set
  availability: Availability[]
  image: string
  swatches: [string, string]
}

export type CarpetBackdrop = {
  kind: 'carpet'
  id: string
  name: string
  size: string
  colorGroups: ColorGroup[]
  price: number
  priceUnit: 'buổi'
  availability: Availability[]
  image: string
  swatch: string
}

export type PaperBackdrop = {
  kind: 'paper'
  id: string
  name: string
  colors: string[]
  price: 0
  availability: Availability[]
}

export type Backdrop = CanvasBackdrop | CarpetBackdrop | PaperBackdrop

const canvas = (
  set: string,
  codes: string[],
  groups: ColorGroup[],
): CanvasBackdrop => ({
  kind: 'canvas',
  id: `set-${set}`,
  name: `Set ${set}`,
  codes,
  colorGroups: groups,
  price: null,
  availability: ['nationwide'],
  image: `/images/site/backdrops/set-${set}.jpg`,
  swatches: [`/images/site/backdrops/set-${set}-a.jpg`, `/images/site/backdrops/set-${set}-b.jpg`],
})

const carpet = (key: string, label: string, swatch: string, groups: ColorGroup[]): CarpetBackdrop => ({
  kind: 'carpet',
  id: `carpet-${key}`,
  name: `Thảm ${label} 01`,
  size: '3,66m × 3m',
  colorGroups: groups,
  price: 200000,
  priceUnit: 'buổi',
  availability: ['studio-rent'],
  image: `/images/site/backdrops/carpet-${key}.jpg`,
  swatch,
})

// 17 màu phông giấy lấy mẫu từ bảng "Phông nền giấy – Miễn phí" khách gửi
export const paperColors = [
  '#111111', '#737373', '#AFAFAF', '#EDEDEB', '#F2F1F7',
  '#D8C6B8', '#E3B987', '#DFAA80', '#EAC342', '#E79333',
  '#930C1B', '#E49CB2', '#6FAED7', '#225AA7', '#3E5946',
  '#6F6E4F', '#BEC17A',
]

export const backdrops: Backdrop[] = [
  {
    kind: 'paper',
    id: 'paper',
    name: 'Phông giấy trơn',
    colors: paperColors,
    price: 0,
    availability: ['studio-free'],
  },
  canvas('041', ['W041', 'F041'], ['tim']),
  canvas('024', ['14RED03'], ['do']),
  canvas('023', ['IS492549876', '14WF004'], ['trang-xam', 'nau-be']),
  canvas('015', ['IS628084940E', 'IS1023475798E'], ['nau-be', 'trang-xam']),
  canvas('011', ['IS1088371160E'], ['do', 'tim']),
  carpet('brown', 'Brown', '#584944', ['nau-be']),
  carpet('beige', 'Beige', '#B69277', ['nau-be']),
  carpet('red', 'Red', '#7A1A26', ['do']),
  carpet('green', 'Green', '#2E5A31', ['xanh']),
]
