const NBSP = ' '

/**
 * Chống "mồ côi" chữ cuối dòng: nối 2 từ cuối bằng khoảng trắng không ngắt,
 * để không bao giờ có 1 từ đứng một mình ở dòng cuối (trên mọi kích thước màn hình).
 * Nếu từ cuối rất ngắn (≤ 3 ký tự, vd. "đ", "giờ") thì nối luôn 3 từ cuối.
 * Dùng cho mọi tiêu đề/đoạn văn. CSS `text-wrap: pretty|balance` là lớp bảo vệ thứ hai.
 */
export function nb(text: string): string {
  const words = text.trim().split(/ +/)
  if (words.length < 3) return words.join(NBSP)
  const last = words[words.length - 1]
  const glue = last.length <= 3 && words.length > 3 ? 3 : 2
  const head = words.slice(0, words.length - glue)
  const tail = words.slice(words.length - glue)
  return `${head.join(' ')} ${tail.join(NBSP)}`
}
