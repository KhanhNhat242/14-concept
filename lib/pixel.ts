// Facebook Pixel (F-10). Mọi event đều đi qua file này.
// Không có NEXT_PUBLIC_FB_PIXEL_ID → không làm gì, không lỗi.

export const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID ?? ''

type StandardEvent = 'PageView' | 'ViewContent' | 'Schedule' | 'Lead' | 'Contact'

type Fbq = (command: 'track' | 'init', event: string, params?: Record<string, unknown>) => void

export function track(event: StandardEvent, params?: Record<string, unknown>): void {
  if (!FB_PIXEL_ID || typeof window === 'undefined') return
  const fbq = (window as unknown as { fbq?: Fbq }).fbq
  if (typeof fbq === 'function') fbq('track', event, params)
}

export type ContactChannel = 'zalo' | 'messenger' | 'phone'

export function trackContact(channel: ContactChannel): void {
  track('Contact', { channel })
}
