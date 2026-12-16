// 2 cơ sở của 14 Concept. Nguồn: docs/REQUIREMENTS.md mục 1.

export type LocationId = 'tan-binh' | 'quan-10'

export type Location = {
  id: LocationId
  name: string
  shortName: string
  zones: string
  /** null = chưa có dữ liệu, UI hiển thị "Đang cập nhật" */
  address: string | null
  mapUrl: string | null
  parking: string | null
  image: string
}

export const locations: Location[] = [
  {
    id: 'tan-binh',
    name: 'Cơ sở Tân Bình',
    shortName: 'Tân Bình',
    zones: 'Zone 1 – 3',
    // TODO(data): số nhà, tên đường cơ sở Tân Bình
    address: '1 Vân Côi, Tân Sơn Nhất',
    mapUrl: 'https://maps.app.goo.gl/2U32UTM6r3k3zGgn6',
    // TODO(data): xác nhận cơ sở nào có chỗ đậu ô tô
    parking: null,
    image: '/images/site/locations/tan-binh.jpg',
  },
  {
    id: 'quan-10',
    name: 'Cơ sở Quận 10 (cũ)',
    shortName: 'Quận 10 (cũ)',
    zones: 'Zone 4 – 5',
    address: '19 Trường Sơn, Cư xá Bắc Hải',
    mapUrl: 'https://maps.app.goo.gl/xGCMPnyhBQuGCpT37',
    parking: null,
    image: '/images/site/locations/quan-10.jpg',
  },
]

export const locationById = (id: LocationId) =>
  locations.find((l) => l.id === id) as Location
