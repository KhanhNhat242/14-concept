// FAQ (F-09). Quy định cọc/hủy CHƯA có dữ liệu → trả lời trung tính, không bịa con số.

export const faqs: { q: string; a: string }[] = [
  {
    q: 'Đặt lịch thuê studio như thế nào?',
    a: 'Chọn zone, ngày và khung giờ trong form đặt lịch bên dưới, hoặc nhắn Zalo 0899 473 747. 14 Concept sẽ gọi lại xác nhận lịch trống cho bạn.',
  },
  {
    // TODO(data): mức cọc, hình thức thanh toán
    q: 'Có cần đặt cọc trước không?',
    a: 'Mức cọc và hình thức thanh toán được 14 Concept báo rõ khi xác nhận lịch qua Zalo hoặc điện thoại, trước khi bạn chuyển khoản.',
  },
  {
    // TODO(data): quy định đổi/hủy giờ
    q: 'Muốn đổi hoặc hủy giờ đã đặt thì sao?',
    a: 'Bạn nhắn Zalo hoặc gọi 0899 473 747 càng sớm càng tốt. Studio sẽ hỗ trợ dời sang khung giờ còn trống theo quy định hiện hành.',
  },
  {
    q: 'Ưu đãi tặng giờ makeup áp dụng ra sao?',
    a: 'Khi book từ 2 giờ trở lên, bạn được tặng thêm 1 giờ makeup tại studio. Đèn, loa, bàn ủi hơi nước và sào treo đồ luôn miễn phí.',
  },
]
