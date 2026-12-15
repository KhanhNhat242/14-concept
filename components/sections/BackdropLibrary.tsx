'use client'

import Image from 'next/image'
import { useState, type CSSProperties, type ReactNode } from 'react'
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
        <ul key={`${color}-${service}`} className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-5 lg:gap-8">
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

function Meta({ title, sub, price, tag }: { title: string; sub: ReactNode; price: string; tag: string }) {
  return (
    <div className="flex flex-1 flex-col pt-4">
      <h3 className="text-base font-semibold sm:text-[1.0625rem]">{nb(title)}</h3>
      <div className="mt-1 text-sm text-ink-soft">{sub}</div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-3">
        <span className="rounded-sm bg-beige px-2 py-1 text-xs font-medium text-charcoal">{tag}</span>
        <span className={`text-sm font-semibold whitespace-nowrap ${price === 'Miễn phí' ? 'text-wood-deep' : ''}`}>{price}</span>
      </div>
    </div>
  )
}

function PaperCard({ b }: { b: Extract<Backdrop, { kind: 'paper' }> }) {
  return (
    <article className="flex w-full flex-col rounded-md transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none">
      <div className="grid aspect-4/5 grid-cols-4 gap-1 overflow-hidden rounded-md border border-line bg-paper p-1.5">
        {b.colors.map((c) => (
          <span key={c} className="rounded-xs" style={{ background: c }} aria-hidden />
        ))}
        <span className="col-span-3 flex items-center justify-center rounded-xs bg-charcoal px-2 text-center text-[0.6875rem] leading-tight font-medium text-cream sm:text-xs">
          Cập nhật liên tục
        </span>
      </div>
      <Meta
        title={b.name}
        sub={`${b.colors.length} màu trơn tại studio`}
        price={formatPrice(b.price)}
        tag={availabilityLabels[b.availability[0]]}
      />
    </article>
  )
}

function CanvasCard({ b }: { b: Extract<Backdrop, { kind: 'canvas' }> }) {
  return (
    <article className="group flex w-full flex-col rounded-md transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none">
      <div className="relative aspect-4/5 overflow-hidden rounded-md border border-line bg-paper">
        <Image
          src={b.image}
          alt={`Mẫu chụp trên phông canvas ${b.name}`}
          fill
          sizes="(min-width: 1024px) 20vw, 50vw"
          className="object-cover transition-transform duration-[1.2s] ease-(--ease-editorial) group-hover:scale-[1.04]"
        />
        <div className="absolute right-2.5 bottom-2.5 flex gap-1.5 sm:right-3 sm:bottom-3">
          {b.swatches.map((s, i) => (
            <span key={s} className="relative size-9 overflow-hidden rounded-sm ring-2 ring-paper sm:size-11">
              <Image src={s} alt={`Vân màu ${b.codes[i] ?? b.codes[0]}`} fill sizes="44px" className="object-cover" />
            </span>
          ))}
        </div>
      </div>
      <Meta
        title={`Canvas ${b.name}`}
        sub={<span className="tabular-nums">Mã {b.codes.join(' · ')}</span>}
        price={formatPrice(b.price)}
        tag={availabilityLabels[b.availability[0]]}
      />
    </article>
  )
}

function CarpetCard({ b }: { b: Extract<Backdrop, { kind: 'carpet' }> }) {
  return (
    <article className="group flex w-full flex-col rounded-md transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none">
      <div className="relative aspect-4/5 overflow-hidden rounded-md border border-line bg-paper">
        <Image
          src={b.image}
          alt={`${b.name} trải sàn trước phông trắng`}
          fill
          sizes="(min-width: 1024px) 20vw, 50vw"
          className="object-cover transition-transform duration-[1.2s] ease-(--ease-editorial) group-hover:scale-[1.04]"
        />
        <span
          className="absolute right-2.5 bottom-2.5 size-9 rounded-full ring-2 ring-paper sm:right-3 sm:bottom-3 sm:size-11"
          style={{ background: b.swatch }}
          aria-hidden
        />
      </div>
      <Meta
        title={b.name}
        sub={`Thảm / sàn màu · ${b.size}`}
        price={formatPrice(b.price, b.priceUnit)}
        tag={availabilityLabels[b.availability[0]]}
      />
    </article>
  )
}
