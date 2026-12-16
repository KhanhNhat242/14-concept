import type { CSSProperties, ReactNode } from 'react'
import { nb } from '@/lib/typography'

/**
 * Tiêu đề section kiểu Swiss: kẻ mảnh phía trên, tiêu đề lớn bên trái,
 * đoạn dẫn (hoặc hành động phụ) bên phải để lấp chiều ngang màn hình lớn.
 * Không đánh số, không nhãn in hoa lặp lại tiêu đề.
 * layout="stacked": xếp dọc trong một cột (nhãn, tiêu đề, đoạn dẫn), khoảng cách do lưới cha quyết định.
 * layout="center": chỉ có tiêu đề, căn giữa theo chiều ngang.
 * Khoảng cách tới nội dung: 32px mobile / 48px desktop.
 */
export default function SectionHeading({
  title,
  accent,
  tag,
  layout = 'split',
  intro,
  aside,
  tone = 'light',
  id,
}: {
  title: string
  /** Dòng thứ hai của tiêu đề, màu gỗ đậm (chỉ dùng với layout="stacked") */
  accent?: string
  /** Nhãn nhỏ phía trên tiêu đề (chỉ dùng với layout="stacked") */
  tag?: ReactNode
  layout?: 'split' | 'stacked' | 'center'
  intro?: string
  aside?: ReactNode
  tone?: 'light' | 'dark'
  id?: string
}) {
  const muted = tone === 'dark' ? 'text-cream/70' : 'text-ink-soft'
  const rule = tone === 'dark' ? 'border-cream/20' : 'border-line'

  if (layout === 'stacked') {
    return (
      <header data-reveal="up">
        {tag && (
          <p className="mb-5 inline-flex items-center gap-2 rounded-md border border-line bg-cream px-3 py-1.5 text-sm font-medium">
            {tag}
          </p>
        )}
        <h2 id={id} className="text-h2 font-semibold">
          {nb(title)}
          {accent && (
            <>
              {' '}
              <span className="block text-wood-deep">{nb(accent)}</span>
            </>
          )}
        </h2>
        {intro && <p className={`mt-5 max-w-[36rem] text-lead ${muted}`}>{nb(intro)}</p>}
        {aside}
      </header>
    )
  }

  if (layout === 'center') {
    return (
      <header className={`mb-8 border-t pt-6 text-center lg:mb-12 lg:pt-8 ${rule}`}>
        <h2 id={id} data-reveal="up" className="text-h2 font-semibold">
          {nb(title)}
        </h2>
      </header>
    )
  }

  return (
    <header className={`mb-8 grid gap-5 border-t pt-6 lg:mb-12 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-8 ${rule}`}>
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
