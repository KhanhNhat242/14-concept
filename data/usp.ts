// 6 điểm mạnh & ưu đãi – chỉ dùng thông tin đã xác nhận (REQUIREMENTS mục 3, 5).

export type UspIcon = 'zones' | 'canvas' | 'light' | 'makeup' | 'parking' | 'star'

export const usps: { icon: UspIcon; title: string; body: string }[] = [
  {
    icon: 'zones',
    title: '5 zone đa phong cách, 2 cơ sở',
    body: 'Vô cực, gỗ ấm, cửa kính, ánh sáng tự nhiên. Zone\u00a01–\u20603 ở Tân Bình, Zone\u00a04–\u20605 ở Quận 10 (cũ).',
  },
  {
    icon: 'canvas',
    title: 'Kho 20+ phông canvas vẽ tay',
    body: 'Miễn phí phông giấy nhiều màu tại studio. Phông canvas còn bán và cho thuê toàn quốc.',
  },
  {
    icon: 'light',
    title: 'Thiết bị có sẵn, không tính thêm phí', // ô hiển thị kèm giá Zone 1 từ data/zones
    body: 'Giá Zone 1 theo giờ, đã gồm đèn, loa, bàn ủi hơi nước và sào treo đồ.',
  },
  {
    icon: 'makeup',
    title: 'Tặng 1 giờ makeup',
    body: 'Book từ 2 giờ trở lên, bạn được tặng thêm 1 giờ makeup ngay tại studio.',
  },
  {
    icon: 'parking',
    title: 'Có chỗ đậu ô tô',
    body: 'Thuận tiện cho ekip mang theo nhiều thiết bị, trang phục và đạo cụ đến buổi chụp.',
  },
  {
    icon: 'star',
    title: 'Đánh giá trên Google Maps', // ô hiển thị kèm điểm từ site.rating
    body: '31 đánh giá, khách khen studio sạch sẽ, nhân viên nhiệt tình và nhiều concept.',
  },
]
