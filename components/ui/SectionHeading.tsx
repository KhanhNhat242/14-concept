import type { CSSProperties, ReactNode } from 'react'
import { nb } from '@/lib/typography'

/**
 * Tiêu đề section kiểu Swiss: kẻ mảnh phía trên, tiêu đề lớn bên trái,
 * đoạn dẫn (hoặc hành động phụ) bên phải để lấp chiều ngang màn hình lớn.
 * Không đánh số, không nhãn in hoa lặp lại tiêu đề.
 * Khoảng cách tới nội dung: 32px mobile / 48px desktop.
 */
export default function SectionHeading({
  title,
  intro,
  aside,
  tone = 'light',
  id,
}: {
  title: string
  intro?: string
  aside?: ReactNode
  tone?: 'light' | 'dark'
  id?: string
}) {
  const muted = tone === 'dark' ? 'text-cream/70' : 'text-ink-soft'
  const rule = tone === 'dark' ? 'border-cream/20' : 'border-line'
  return (
    <header className={`mb-8 grid gap-5 border-t pt-6 lg:mb-12 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-9 ${rule}`}>
      <h2 id={id} data-reveal="up" className="text-h2 font-semibold lg:col-span-7">
        {nb(title)}
      </h2>
      {(intro || aside) && (
        <div
          data-reveal="up"
          style={{ '--reveal-delay': '120ms' } as CSSProperties}
          className="lg:col-span-5 lg:col-start-8 lg:justify-self-end xl:col-span-4 xl:col-start-9"
        >
          {intro && <p className={`max-w-[36rem] text-lead ${muted}`}>{nb(intro)}</p>}
          {aside}
        </div>
      )}
    </header>
  )
}
