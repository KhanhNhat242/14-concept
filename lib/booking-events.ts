import type { ZoneSlug } from '@/data/zones'

/** Sự kiện chọn zone từ thẻ zone → form đặt lịch tự chọn sẵn zone đó. */
export const SELECT_ZONE_EVENT = 'tc:select-zone'

let lastSelected: ZoneSlug | null = null

/** Zone được chọn gần nhất (cho trường hợp form tải xong sau khi người dùng bấm). */
export const getLastSelectedZone = () => lastSelected

export function selectZone(slug: ZoneSlug): void {
  lastSelected = slug
  window.dispatchEvent(new CustomEvent<ZoneSlug>(SELECT_ZONE_EVENT, { detail: slug }))
}
