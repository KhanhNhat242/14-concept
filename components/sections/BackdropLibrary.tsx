'use client'

import Image from 'next/image'
import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { buttonClass } from '@/components/ui/Button'
import ContactLink from '@/components/ui/ContactLink'
import { ArrowRight, ArrowUpRight, ChevronDown } from '@/components/ui/Icons'
import {
  availabilityLabels,
  backdrops,
  colorGroups,
  type Availability,
  type Backdrop,
  type ColorGroup,
} from '@/data/backdrops'
import { formatPrice } from '@/lib/format'
import { nb } from '@/lib/typography'

type ColorFilter = ColorGroup | 'all'
type ServiceFilter = Availability | 'all'

const services: { id: ServiceFilter; label: string }[] = [
  { id: 'all', label: 'Mọi dịch vụ' },
  { id: 'studio-free', label: availabilityLabels['studio-free'] },
  { id: 'studio-rent', label: availabilityLabels['studio-rent'] },
  { id: 'nationwide', label: availabilityLabels.nationwide },
]

const matchColor = (b: Backdrop, c: ColorFilter) => c === 'all' || b.kind === 'paper' || b.colorGroups.includes(c)
const matchService = (b: Backdrop, s: ServiceFilter) => s === 'all' || b.availability.includes(s)

/** Số mẫu hiện mỗi lượt: 3 hàng × 3 cột trên desktop */
const PAGE_SIZE = 9

export default function BackdropLibrary() {
  const [color, setColor] = useState<ColorFilter>('all')
  const [service, setService] = useState<ServiceFilter>('all')
  const [limit, setLimit] = useState(PAGE_SIZE)
  const listRef = useRef<HTMLUListElement>(null)
  const matched = backdrops.filter((b) => matchColor(b, color) && matchService(b, service))
  const shown = matched.slice(0, limit)

  // Đổi bộ lọc thì quay về lượt đầu
  const pickColor = (c: ColorFilter) => {
    setColor(c)
    setLimit(PAGE_SIZE)
  }
  const pickService = (s: ServiceFilter) => {
    setService(s)
    setLimit(PAGE_SIZE)
  }

  const showMore = () => {
    const firstNew = shown.length
    flushSync(() => setLimit(limit + PAGE_SIZE))
    // Nút có thể biến mất sau khi bấm: đưa focus tới mẫu mới đầu tiên để bàn phím không bị lạc
    listRef.current?.children[firstNew]?.querySelector('a')?.focus({ preventScroll: true })
  }

  return (
    <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-10">
      {/* Bộ lọc: cột trái bám theo khi cuộn ở desktop, hai hàng chip cuộn ngang ở mobile */}
      <div className="mb-6 flex flex-col gap-4 lg:sticky lg:top-24 lg:mb-0 lg:gap-7">
        <FilterGroup label="Màu sắc">
          {colorGroups.map((g) => (
            <Chip key={g.id} active={color === g.id} onClick={() => pickColor(g.id)}>
              {g.dot && <span className="size-3 rounded-full ring-1 ring-charcoal/15" style={{ background: g.dot }} />}
              {g.label}
            </Chip>
          ))}
        </FilterGroup>
        <FilterGroup label="Dịch vụ">
          {services.map((s) => (
            <Chip key={s.id} active={service === s.id} onClick={() => pickService(s.id)} subtle>
              {s.label}
            </Chip>
          ))}
        </FilterGroup>
      </div>

      <div>
        <p aria-live="polite" className="mb-4 text-sm text-ink-soft lg:mb-5">
          Đang hiển thị <span className="font-semibold text-charcoal">{shown.length}</span>
          {shown.length < matched.length && ` / ${matched.length}`} mẫu
        </p>

        {shown.length > 0 ? (
          <ul ref={listRef} key={`${color}-${service}`} className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:gap-7">
            {shown.map((b, i) => (
              <li key={b.id} className="backdrop-item card-in flex" style={{ '--d': `${Math.min(i % PAGE_SIZE, 6) * 60}ms` } as CSSProperties}>
                {b.kind === 'paper' ? <PaperCard b={b} /> : b.kind === 'canvas' ? <CanvasCard b={b} /> : <CarpetCard b={b} />}
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-md border border-dashed border-line px-6 py-14 text-center text-ink-soft">
            Chưa có mẫu phù hợp bộ lọc này. Nhắn Zalo để nhận catalog đầy đủ.
          </p>
        )}

        {shown.length < matched.length && (
          <div className="mt-8 flex justify-center lg:mt-10">
            <button type="button" onClick={showMore} className={buttonClass('outline')}>
              Xem thêm {Math.min(PAGE_SIZE, matched.length - shown.length)} mẫu
              <ChevronDown className="size-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function FilterGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={`Lọc theo ${label.toLowerCase()}`}>
      <p aria-hidden className="mb-3 hidden border-b border-line pb-3 text-sm font-semibold lg:block">
        {label}
      </p>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0 lg:flex-col lg:flex-nowrap lg:overflow-visible">
        {children}
      </div>
    </div>
  )
}

function Chip({
  active,
  onClick,
  children,
  subtle,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
  subtle?: boolean
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.97] motion-reduce:transition-none ${
        active
          ? subtle
            ? 'border-charcoal bg-charcoal text-cream'
            : 'border-navy bg-navy text-white'
          : 'border-ink-soft/40 bg-paper text-charcoal hover:border-charcoal'
      }`}
    >
      {children}
    </button>
  )
}

/**
 * Khung thẻ sản phẩm: ảnh nằm lọt giữa nền trung tính, dưới là tên – mã – giá kèm nút tròn.
 * Rê chuột (hoặc Tab tới nút): ảnh phóng ra kín khung và phần mô tả trượt ra dưới thẻ, đè lên hàng kế
 * nên lưới không bị xô. Máy cảm ứng không có rê chuột thì mô tả luôn hiện. CSS: .backdrop-card trong globals.css.
 */
function ProductCard({
  b,
  title,
  sub,
  price,
  swatches,
  children,
}: {
  b: Backdrop
  title: string
  sub: string
  price: string
  /** Mẫu màu ở góc ảnh */
  swatches?: ReactNode
  children: ReactNode
}) {
  const action =
    'relative flex size-9 shrink-0 items-center justify-center rounded-full bg-beige text-charcoal transition-[color,background-color,transform] duration-150 after:absolute after:-inset-1 hover:bg-navy hover:text-white active:scale-95 motion-reduce:transition-none'

  const [amount, unit] = price.split('/')

  return (
    <article className="backdrop-card relative flex w-full flex-col rounded-md border border-line bg-cream">
      <div className="backdrop-media relative aspect-4/5 overflow-hidden rounded-t-[5px] lg:aspect-square">
        {children}
        {swatches && <div className="absolute right-[9%] bottom-[9%] flex -space-x-1.5">{swatches}</div>}
      </div>

      <div className="flex flex-1 flex-col p-3 sm:px-4">
        <h3 className="text-[0.9375rem] font-semibold sm:text-base">{nb(title)}</h3>
        <p className="mt-0.5 text-xs wrap-break-word text-ink-soft tabular-nums sm:text-[0.8125rem]">{sub}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className={`min-w-0 text-sm leading-tight font-semibold ${b.price === 0 ? 'text-wood-deep' : ''}`}>
            {amount}
            {/* Thẻ hẹp: đơn vị xuống dòng để không đẩy nút ra ngoài khung */}
            {unit && <span className="inline-block">/{unit}</span>}
          </span>
          {b.kind === 'canvas' ? (
            <ContactLink channel="zalo" aria-label={`Hỏi giá ${title} qua Zalo`} className={action}>
              <ArrowUpRight className="size-4" />
            </ContactLink>
          ) : (
            <a href="#dat-lich" aria-label={`Đặt lịch dùng ${title}`} className={action}>
              <ArrowRight className="size-4" />
            </a>
          )}
        </div>
      </div>

      <div className="backdrop-detail px-3 pb-3 text-[0.8125rem] leading-relaxed sm:px-4 sm:pb-4 sm:text-sm">
        <p className="text-ink-soft">{nb(b.description)}</p>
        <p className="mt-2 font-medium">{b.availability.map((a) => availabilityLabels[a]).join(', ')}</p>
      </div>
    </article>
  )
}

const photoSizes = '(min-width: 1024px) 26vw, (min-width: 768px) 30vw, 45vw'
const swatchClass = 'relative size-7 overflow-hidden rounded-full ring-2 ring-cream'

function PaperCard({ b }: { b: Extract<Backdrop, { kind: 'paper' }> }) {
  return (
    <ProductCard b={b} title={b.name} sub={`${b.colors.length} màu trơn tại studio`} price={formatPrice(b.price)}>
      <div className="backdrop-photo grid size-full grid-cols-4 gap-1">
        {b.colors.map((c) => (
          <span key={c} className="rounded-xs" style={{ background: c }} aria-hidden />
        ))}
        <span className="col-span-3 flex items-center justify-center rounded-xs bg-charcoal px-1 text-center text-[0.6875rem] leading-tight font-medium text-cream">
          Cập nhật liên tục
        </span>
      </div>
    </ProductCard>
  )
}

function CanvasCard({ b }: { b: Extract<Backdrop, { kind: 'canvas' }> }) {
  return (
    <ProductCard
      b={b}
      title={`Canvas ${b.name}`}
      sub={`Mã ${b.codes.join(' · ')}`}
      price={formatPrice(b.price)}
      swatches={b.swatches.map((s, i) => (
        <span key={s} className={swatchClass}>
          <Image src={s} alt={`Vân màu ${b.codes[i] ?? b.codes[0]}`} fill sizes="28px" className="object-cover" />
        </span>
      ))}
    >
      <Image src={b.image} alt={`Mẫu chụp trên phông canvas ${b.name}`} fill sizes={photoSizes} className="backdrop-photo object-cover object-top" />
    </ProductCard>
  )
}

function CarpetCard({ b }: { b: Extract<Backdrop, { kind: 'carpet' }> }) {
  return (
    <ProductCard
      b={b}
      title={b.name}
      sub={`Thảm / sàn màu · ${b.size}`}
      price={formatPrice(b.price, b.priceUnit)}
      swatches={<span className={swatchClass} style={{ background: b.swatch }} aria-hidden />}
    >
      <Image src={b.image} alt={`${b.name} trải sàn trước phông trắng`} fill sizes={photoSizes} className="backdrop-photo object-cover object-bottom" />
    </ProductCard>
  )
}
