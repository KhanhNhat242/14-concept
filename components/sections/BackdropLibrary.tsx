'use client'

import Image from 'next/image'
import { useState, type CSSProperties, type ReactNode } from 'react'
import ContactLink from '@/components/ui/ContactLink'
import { ArrowRight, ArrowUpRight } from '@/components/ui/Icons'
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

export default function BackdropLibrary() {
  const [color, setColor] = useState<ColorFilter>('all')
  const [service, setService] = useState<ServiceFilter>('all')
  const shown = backdrops.filter((b) => matchColor(b, color) && matchService(b, service))

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 lg:mb-8 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Lọc theo màu" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          {colorGroups.map((g) => (
            <Chip key={g.id} active={color === g.id} onClick={() => setColor(g.id)}>
              {g.dot && <span className="size-3 rounded-full ring-1 ring-charcoal/15" style={{ background: g.dot }} />}
              {g.label}
            </Chip>
          ))}
        </div>
        <div role="group" aria-label="Lọc theo dịch vụ" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          {services.map((s) => (
            <Chip key={s.id} active={service === s.id} onClick={() => setService(s.id)} subtle>
              {s.label}
            </Chip>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="mb-4 text-sm text-ink-soft lg:mb-6">
        Đang hiển thị <span className="font-semibold text-charcoal">{shown.length}</span> mẫu
      </p>

      {shown.length > 0 ? (
        <ul key={`${color}-${service}`} className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-5 lg:gap-4 xl:gap-6">
          {shown.map((b, i) => (
            <li key={b.id} className="card-in flex" style={{ '--d': `${Math.min(i, 6) * 60}ms` } as CSSProperties}>
              {b.kind === 'paper' ? <PaperCard b={b} /> : b.kind === 'canvas' ? <CanvasCard b={b} /> : <CarpetCard b={b} />}
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-md border border-dashed border-line px-6 py-14 text-center text-ink-soft">
          Chưa có mẫu phù hợp bộ lọc này. Nhắn Zalo để nhận catalog đầy đủ.
        </p>
      )}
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
 * Khung thẻ sản phẩm: nhãn dịch vụ (trái) + mẫu màu (phải) ở trên, ảnh nằm lọt giữa nền trung tính,
 * thanh tên – mã – giá kèm nút tròn ở dưới. Thanh nằm ngoài ảnh để không che mặt thảm/phông.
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
  /** Mẫu màu: trên góc thẻ ở màn hình lớn, trên góc ảnh ở thẻ hẹp */
  swatches?: ReactNode
  children: ReactNode
}) {
  const action =
    'relative flex size-9 shrink-0 items-center justify-center rounded-full bg-beige text-charcoal transition-[color,background-color,transform] duration-150 after:absolute after:-inset-1 hover:bg-navy hover:text-white active:scale-95 motion-reduce:transition-none'

  const [amount, unit] = price.split('/')

  return (
    <article className="group flex w-full flex-col rounded-md border border-line bg-cream p-2 transition-colors duration-200 hover:border-ink-soft/50 sm:p-3">

      <div className="relative mx-auto my-3 aspect-4/5 w-full overflow-hidden rounded-sm sm:my-4 sm:w-5/6">
        {children}
        {swatches && <div className="absolute right-2 bottom-2 flex -space-x-1.5 xl:hidden">{swatches}</div>}
      </div>

      <div className="flex flex-1 flex-col rounded-sm bg-paper p-3">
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
    </article>
  )
}

const photoClass =
  'object-cover transition-transform duration-[1.2s] ease-(--ease-editorial) group-hover:scale-[1.04] motion-reduce:transform-none'
const photoSizes = '(min-width: 1024px) 17vw, 45vw'
const swatchClass = 'relative size-7 xl:size-6 min-[1400px]:size-7 overflow-hidden rounded-full ring-2 ring-cream'

function PaperCard({ b }: { b: Extract<Backdrop, { kind: 'paper' }> }) {
  return (
    <ProductCard b={b} title={b.name} sub={`${b.colors.length} màu trơn tại studio`} price={formatPrice(b.price)}>
      <div className="grid size-full grid-cols-4 gap-1">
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
      <Image src={b.image} alt={`Mẫu chụp trên phông canvas ${b.name}`} fill sizes={photoSizes} className={photoClass} />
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
      <Image src={b.image} alt={`${b.name} trải sàn trước phông trắng`} fill sizes={photoSizes} className={photoClass} />
    </ProductCard>
  )
}
