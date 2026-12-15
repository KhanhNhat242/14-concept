/** 200000 → "200.000đ" */
export function formatVND(value: number): string {
  return `${new Intl.NumberFormat('vi-VN').format(value)}đ`
}

/** Giá hiển thị: null → "Liên hệ", 0 → "Miễn phí" */
export function formatPrice(value: number | null, unit?: string): string {
  if (value === null) return 'Liên hệ'
  if (value === 0) return 'Miễn phí'
  return unit ? `${formatVND(value)}/${unit}` : formatVND(value)
}

/** 4.7 → "4,7" */
export function formatDecimal(value: number): string {
  return new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 }).format(value)
}

/** Date → "dd/mm/yyyy" */
export function formatDate(date: Date): string {
  const d = String(date.getDate()).padStart(2, '0')
  const m = String(date.getMonth() + 1).padStart(2, '0')
  return `${d}/${m}/${date.getFullYear()}`
}
