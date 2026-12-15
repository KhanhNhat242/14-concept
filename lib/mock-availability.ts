// MOCK: thay bằng API lịch thật. Lịch trống ở bản demo chỉ để minh họa (F-02, rule R6).

import type { ZoneSlug } from '@/data/zones'

// TODO(data): giờ mở/đóng cửa thật của studio (Google Doc nội dung của khách)
export const mockOpenHour = 8
export const mockCloseHour = 22

/** Các giờ bắt đầu có thể đặt: 08:00 → 21:00 */
export const mockSlots = Array.from({ length: mockCloseHour - mockOpenHour }, (_, i) => mockOpenHour + i)

/** Giờ đã có người đặt – sinh giả lập ổn định theo zone + ngày (cùng input → cùng kết quả). */
export function mockBookedHours(zone: ZoneSlug, dateKey: string): Set<number> {
  let h = 2166136261
  for (const ch of `${zone}|${dateKey}`) {
    h ^= ch.charCodeAt(0)
    h = Math.imul(h, 16777619)
  }
  const booked = new Set<number>()
  const count = 3 + (Math.abs(h) % 3)
  for (let i = 0; booked.size < count && i < 20; i++) {
    h = Math.imul(h ^ (h >>> 13), 1274126177)
    const start = mockSlots[Math.abs(h) % mockSlots.length]
    booked.add(start)
    if (Math.abs(h) % 2 === 0 && start + 1 < mockCloseHour) booked.add(start + 1)
  }
  return booked
}

export const hourLabel = (h: number) => `${String(h).padStart(2, '0')}:00`
