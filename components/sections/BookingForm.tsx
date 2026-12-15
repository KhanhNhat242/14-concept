'use client'

import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
import { DatePicker, Form, Input, InputNumber } from 'antd'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import { buttonClass } from '@/components/ui/Button'
import { ArrowRight, Check, Messenger, Star, Zalo } from '@/components/ui/Icons'
import { locationById } from '@/data/locations'
import { combo } from '@/data/pricing'
import { site } from '@/data/site'
import { zones, type ZoneSlug } from '@/data/zones'
import { getLastSelectedZone, SELECT_ZONE_EVENT } from '@/lib/booking-events'
import { formatDecimal, formatPrice, formatVND } from '@/lib/format'
import { hourLabel, mockBookedHours, mockCloseHour, mockSlots } from '@/lib/mock-availability'
import { track, trackContact } from '@/lib/pixel'

type Slot = { start: number | null; hours: number }

type Values = {
  zone: ZoneSlug
  date: Dayjs
  slot: Slot
  people: number
  name: string
  phone: string
  note?: string
}

const capitalize = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

const PHONE_RE = /^(0|\+84)(3|5|7|8|9)\d{8}$/

/* ---------- Chọn zone ---------- */
function ZonePicker({ value, onChange }: { value?: ZoneSlug; onChange?: (v: ZoneSlug) => void }) {
  return (
    <div role="radiogroup" aria-label="Chọn zone" className="grid grid-cols-2 gap-3 sm:grid-cols-5">
      {zones.map((z) => {
        const active = value === z.slug
        return (
          <button
            key={z.slug}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange?.(z.slug)}
            className={`group relative flex flex-col overflow-hidden rounded-md border text-left transition-[border-color,box-shadow,transform] duration-150 active:scale-[0.98] motion-reduce:transition-none ${
              active ? 'border-navy ring-1 ring-navy' : 'border-line hover:border-ink-soft'
            } ${z.slug === 'zone-5' ? 'col-span-2 sm:col-span-1' : ''}`}
          >
            <span className="relative block aspect-16/9 w-full overflow-hidden bg-paper sm:aspect-4/3">
              <Image src={z.image} alt="" fill sizes="(min-width: 640px) 12vw, 45vw" className="object-cover" />
              {z.isNew && (
                <span className="absolute top-1.5 right-1.5 rounded-sm bg-navy px-1.5 py-0.5 text-[0.625rem] font-semibold uppercase text-white">
                  Mới
                </span>
              )}
              <span
                className={`absolute top-1.5 left-1.5 flex size-5 items-center justify-center rounded-full border transition-colors duration-150 ${
                  active ? 'border-navy bg-navy text-white' : 'border-white/80 bg-white/70 text-transparent'
                }`}
              >
                <Check key={String(active)} className={`size-3 ${active ? 'check-pop' : ''}`} />
              </span>
            </span>
            <span className="flex flex-col bg-white px-3 py-2.5">
              <span className="text-sm font-semibold">{z.name}</span>
              <span className="text-xs text-ink-soft">{locationById(z.locationId).shortName}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

/* ---------- Chọn khung giờ (lịch trống MOCK) ---------- */
function SlotPicker({
  value = { start: null, hours: 2 },
  onChange,
  zone,
  date,
}: {
  value?: Slot
  onChange?: (v: Slot) => void
  zone?: ZoneSlug
  date?: Dayjs | null
}) {
  const booked = useMemo(
    () => (zone && date ? mockBookedHours(zone, date.format('YYYY-MM-DD')) : new Set<number>()),
    [zone, date],
  )

  if (!zone || !date) {
    return (
      <p className="rounded-md border border-dashed border-line bg-white/60 px-4 py-6 text-center text-sm text-ink-soft">
        Chọn zone và ngày để xem khung giờ còn trống.
      </p>
    )
  }

  const fits = (start: number, hours: number) => {
    if (start + hours > mockCloseHour) return false
    for (let h = start; h < start + hours; h++) if (booked.has(h)) return false
    return true
  }
  const inRange = (h: number) => value.start !== null && h >= value.start && h < value.start + value.hours

  const setHours = (hours: number) => {
    const next = Math.max(1, Math.min(8, hours))
    onChange?.({ start: value.start !== null && fits(value.start, next) ? value.start : null, hours: next })
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-sm text-ink-soft">Số giờ thuê</span>
          <div className="inline-flex items-center rounded-md border border-ink-soft bg-white">
            <button type="button" aria-label="Giảm 1 giờ" onClick={() => setHours(value.hours - 1)} className="size-11 rounded-md text-lg transition-colors duration-150 hover:bg-cream active:bg-beige">
              −
            </button>
            <span className="min-w-14 text-center text-sm font-semibold tabular-nums" aria-live="polite">
              {value.hours} giờ
            </span>
            <button type="button" aria-label="Thêm 1 giờ" onClick={() => setHours(value.hours + 1)} className="size-11 rounded-md text-lg transition-colors duration-150 hover:bg-cream active:bg-beige">
              +
            </button>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs text-ink-soft">
          <span className="flex items-center gap-1.5"><span className="size-3 rounded-sm border border-line bg-white" />Trống</span>
          <span className="flex items-center gap-1.5"><span className="size-3 rounded-sm bg-navy" />Đang chọn</span>
          <span className="flex items-center gap-1.5"><span className="size-3 rounded-sm bg-beige" />Đã kín</span>
        </div>
      </div>

      <div role="listbox" aria-label="Khung giờ bắt đầu" className="grid grid-cols-4 gap-2 sm:grid-cols-7">
        {mockSlots.map((h) => {
          const isBooked = booked.has(h)
          const selectable = !isBooked && fits(h, value.hours)
          const selected = inRange(h)
          return (
            <button
              key={h}
              type="button"
              role="option"
              aria-selected={selected}
              disabled={!selectable && !selected}
              onClick={() => onChange?.({ start: h, hours: value.hours })}
              className={`min-h-11 rounded-md border text-sm font-medium tabular-nums transition-[color,background-color,border-color,transform] duration-150 motion-reduce:transition-none ${
                selected
                  ? 'border-navy bg-navy text-white'
                  : isBooked
                    ? 'cursor-not-allowed border-transparent bg-beige text-charcoal line-through'
                    : selectable
                      ? 'border-ink-soft/40 bg-white hover:border-navy hover:text-navy active:scale-95'
                      : 'cursor-not-allowed border-line bg-white text-ink-soft/60'
              }`}
            >
              {hourLabel(h)}
            </button>
          )
        })}
      </div>
      <p className="mt-3 text-xs text-ink-soft">
        Lịch trống mang tính minh họa. 14 Concept sẽ xác nhận lại khung giờ khi gọi cho bạn.
      </p>
    </div>
  )
}

/* ---------- Form ---------- */
export default function BookingForm() {
  const [form] = Form.useForm<Values>()
  const [done, setDone] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const zone = Form.useWatch('zone', form)
  const date = Form.useWatch('date', form)
  const slot = Form.useWatch('slot', form)
  const people = Form.useWatch('people', form)
  const name = Form.useWatch('name', form)
  const phone = Form.useWatch('phone', form)

  // Chọn zone từ thẻ zone ở section 3
  useEffect(() => {
    const onSelect = (e: Event) => {
      const slug = (e as CustomEvent<ZoneSlug>).detail
      form.setFieldsValue({ zone: slug, slot: { start: null, hours: form.getFieldValue('slot')?.hours ?? 2 } })
    }
    window.addEventListener(SELECT_ZONE_EVENT, onSelect)
    const pending = getLastSelectedZone()
    if (pending && !form.getFieldValue('zone')) form.setFieldsValue({ zone: pending })
    return () => window.removeEventListener(SELECT_ZONE_EVENT, onSelect)
  }, [form])

  const zoneData = zones.find((z) => z.slug === zone)
  const hours = slot?.hours ?? 2
  const estimate = zoneData?.pricePerHour ? formatVND(zoneData.pricePerHour * hours) : formatPrice(null)
  const bonus = hours >= combo.minHours
  // Các bước hoàn tất theo thứ tự: bước sau chỉ tính khi bước trước đã xong
  const stepDone = [
    Boolean(zone),
    Boolean(date) && slot?.start != null,
    typeof people === 'number' && people >= 1,
    Boolean(name?.trim()) && PHONE_RE.test((phone ?? '').replace(/[\s.-]/g, '')),
  ].reduce<boolean[]>((acc, ok, i) => [...acc, ok && (i === 0 || acc[i - 1])], [])

  const buildMessage = (v: Values) => {
    const z = zones.find((x) => x.slug === v.zone)!
    const start = v.slot.start ?? 0
    return [
      'Chào 14 Concept, mình muốn đặt lịch:',
      `- Zone: ${z.name} (${locationById(z.locationId).shortName})`,
      `- Ngày: ${capitalize(v.date.format('dddd, DD/MM/YYYY'))}`,
      `- Giờ: ${hourLabel(start)} – ${hourLabel(start + v.slot.hours)} (${v.slot.hours} giờ)`,
      `- Số người: ${v.people}`,
      v.note ? `- Ghi chú: ${v.note}` : null,
      `- Liên hệ: ${v.name} – ${v.phone}`,
    ]
      .filter(Boolean)
      .join('\n')
  }

  const onFinish = (v: Values) => {
    const msg = buildMessage(v)
    setDone(msg)
    setCopied(false)
    track('Schedule', { content_name: v.zone, hours: v.slot.hours })
    track('Lead', { content_name: v.zone })
    document.getElementById('dat-lich-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const sendVia = async (channel: 'zalo' | 'messenger') => {
    if (!done) return
    try {
      await navigator.clipboard.writeText(done)
      setCopied(true)
    } catch {
      setCopied(false)
    }
    trackContact(channel)
    const url = channel === 'zalo' ? site.zaloUrl : `${site.messengerUrl}?text=${encodeURIComponent(done)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  if (done) {
    return (
      <div className="card-in rounded-md border border-line bg-white p-6 sm:p-10" role="status">
        <span className="check-pop flex size-12 items-center justify-center rounded-full bg-navy text-white">
          <Check className="size-6" />
        </span>
        <h3 className="mt-6 text-h3 font-semibold">Đã nhận yêu cầu giữ lịch</h3>
        <p className="mt-2 max-w-[34rem] text-ink-soft">
          14 Concept sẽ gọi lại để xác nhận. Muốn chốt nhanh hơn, gửi nội dung này qua Zalo hoặc Messenger.
        </p>
        <pre className="mt-6 overflow-x-auto rounded-md bg-cream p-4 font-sans text-sm leading-relaxed whitespace-pre-wrap">
          {done}
        </pre>
        <div className="mt-6 grid gap-3 sm:flex">
          <button type="button" onClick={() => sendVia('zalo')} className={buttonClass('primary')}>
            <Zalo className="size-6" />
            Gửi qua Zalo
          </button>
          <button type="button" onClick={() => sendVia('messenger')} className={buttonClass('outline')}>
            <Messenger className="size-5" />
            Gửi qua Messenger
          </button>
          <button
            type="button"
            onClick={() => {
              setDone(null)
              form.resetFields()
            }}
            className="min-h-12 px-4 text-[0.9375rem] font-medium text-ink-soft underline-offset-4 hover:underline"
          >
            Đặt lịch khác
          </button>
        </div>
        {copied && <p className="mt-4 text-sm text-wood-deep">Đã sao chép nội dung, chỉ cần dán vào khung chat để gửi.</p>}
      </div>
    )
  }

  return (
    <Form<Values>
      form={form}
      layout="vertical"
      requiredMark={false}
      onFinish={onFinish}
      initialValues={{ slot: { start: null, hours: 2 }, people: 2 }}
      onValuesChange={(changed) => {
        if ('zone' in changed || 'date' in changed) {
          form.setFieldValue('slot', { start: null, hours: form.getFieldValue('slot')?.hours ?? 2 })
        }
      }}
      className="rounded-md border border-line bg-paper p-5 sm:p-8 xl:p-10"
    >
      <Step n="1" title="Chọn zone" done={stepDone[0]} />
      <Form.Item name="zone" rules={[{ required: true, message: 'Vui lòng chọn zone muốn đặt' }]}>
        <ZonePicker />
      </Form.Item>

      <Step n="2" title="Chọn ngày và khung giờ" done={stepDone[1]} />
      <Form.Item name="date" label="Ngày chụp" rules={[{ required: true, message: 'Vui lòng chọn ngày chụp' }]}>
        <DatePicker
          className="w-full sm:max-w-80"
          format="dddd, DD/MM/YYYY"
          placeholder="Chọn ngày"
          inputReadOnly
          disabledDate={(d) => d.isBefore(dayjs().startOf('day'))}
        />
      </Form.Item>
      <Form.Item
        name="slot"
        label="Khung giờ bắt đầu"
        rules={[
          {
            validator: (_, v: Slot | undefined) =>
              v?.start !== null && v?.start !== undefined
                ? Promise.resolve()
                : Promise.reject(new Error('Vui lòng chọn khung giờ còn trống')),
          },
        ]}
      >
        <SlotPicker zone={zone} date={date} />
      </Form.Item>

      <Step n="3" title="Thông tin buổi chụp" done={stepDone[2]} />
      <div className="grid gap-x-5 sm:grid-cols-[10rem_1fr]">
        <Form.Item name="people" label="Số người" rules={[{ required: true, message: 'Nhập số người' }]}>
          <InputNumber min={1} max={50} className="w-full" />
        </Form.Item>
        <Form.Item name="note" label="Ghi chú (concept, phông, thảm muốn dùng…)">
          <Input placeholder="Ví dụ: chụp lookbook, cần phông Set 041" maxLength={300} />
        </Form.Item>
      </div>

      <Step n="4" title="Thông tin liên hệ" done={stepDone[3]} />
      <div className="grid gap-x-5 sm:grid-cols-2">
        <Form.Item name="name" label="Họ tên" rules={[{ required: true, whitespace: true, message: 'Vui lòng nhập họ tên' }]}>
          <Input autoComplete="name" placeholder="Nguyễn Văn A" />
        </Form.Item>
        <Form.Item
          name="phone"
          label="Số điện thoại / Zalo"
          rules={[
            { required: true, message: 'Vui lòng nhập số điện thoại' },
            {
              validator: (_, v: string | undefined) =>
                !v || PHONE_RE.test(v.replace(/[\s.-]/g, ''))
                  ? Promise.resolve()
                  : Promise.reject(new Error('Số điện thoại chưa đúng định dạng')),
            },
          ]}
        >
          <Input type="tel" inputMode="tel" autoComplete="tel" placeholder="09xx xxx xxx" />
        </Form.Item>
      </div>

      {/* Tóm tắt + gửi */}
      <div data-hide-fab className="mt-2 flex flex-col gap-5 border-t border-line pt-6 lg:flex-row lg:items-end lg:justify-between">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-sm text-ink-soft">Zone</dt>
            <dd className="mt-1 font-medium">{zoneData?.name ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-sm text-ink-soft">Khung giờ</dt>
            <dd className="mt-1 font-medium tabular-nums">
              {slot?.start != null ? `${hourLabel(slot.start)} – ${hourLabel(slot.start + hours)}` : `${hours} giờ`}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-ink-soft">Tạm tính</dt>
            <dd className="mt-1 font-medium">{zoneData ? estimate : '—'}</dd>
          </div>
          {bonus && (
            <div className="col-span-2 sm:col-span-3">
              <dd className="inline-flex items-center gap-2 rounded-full bg-navy px-3 py-1.5 text-xs font-medium text-white">
                <Check className="check-pop size-3.5" />
                {combo.gift} cho lịch từ {combo.minHours} giờ
              </dd>
            </div>
          )}
        </dl>
        <button type="submit" className={buttonClass('primary', 'w-full shrink-0 px-8 lg:w-auto')}>
          Gửi yêu cầu giữ lịch
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Hàng tin cậy: chỉ số liệu thật, không khan hiếm giả */}
      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-soft sm:text-sm">
        <li className="flex items-center gap-1.5">
          <Star className="size-4 text-wood" aria-hidden />
          <span>
            <span className="font-semibold text-charcoal">{formatDecimal(site.rating.score)}</span> · {site.rating.count} đánh giá Google
          </span>
        </li>
        <li className="flex items-center gap-1.5">
          <Check className="size-4 text-wood" aria-hidden />
          Gửi yêu cầu miễn phí, chưa cần thanh toán
        </li>
        <li className="flex items-center gap-1.5">
          <Check className="size-4 text-wood" aria-hidden />
          Studio gọi lại xác nhận lịch
        </li>
      </ul>
    </Form>
  )
}

function Step({ n, title, done }: { n: string; title: string; done?: boolean }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-[0.9375rem] font-semibold [&:not(:first-of-type)]:mt-4">
      <span
        className={`flex size-7 items-center justify-center rounded-full border text-xs tabular-nums transition-colors duration-200 ${
          done ? 'border-navy bg-navy text-white' : 'border-charcoal'
        }`}
      >
        {done ? <Check className="check-pop size-3.5" /> : n}
      </span>
      {title}
      {done && <span className="sr-only">(đã xong)</span>}
    </p>
  )
}
