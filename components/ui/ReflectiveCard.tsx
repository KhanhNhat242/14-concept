'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { createPlateRenderer, toLinearRgb } from '@/lib/reflective-plate'
import { colors } from '@/lib/tokens'

interface Props {
  children: ReactNode
  /** Có ảnh: ánh sáng phủ trong suốt lên ảnh. Không có: thẻ là tấm kim loại charcoal */
  photo?: ReactNode
  /** Ảnh nhỏ đã làm mờ, dùng làm cảnh phản chiếu trên tấm kim loại */
  reflection?: string
  metalness?: number
  roughness?: number
  blurStrength?: number
  shine?: number
  glare?: number
  /** Góc nghiêng tối đa (độ) */
  tilt?: number
  className?: string
  contentClassName?: string
}

const RADIUS = 6
const SWEEP_MS = 1400

/**
 * Thẻ phản quang theo ReflectiveCard của React Bits: thẻ nghiêng theo con trỏ/ngón tay, vệt sáng và
 * cảnh phản chiếu trượt theo góc nghiêng. Khi cuộn tới lần đầu, ánh sáng quét qua một lượt.
 * Chỉ vẽ khi có chuyển động và đang trong màn hình. Giảm chuyển động: đứng yên, vẫn có ánh kim.
 */
export default function ReflectiveCard({
  children,
  photo,
  reflection,
  metalness = 1,
  roughness = 0.3,
  blurStrength = 6,
  shine = 1,
  glare = 0.5,
  tilt = 12,
  className = '',
  contentClassName = '',
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const slotRef = useRef<HTMLDivElement>(null)
  const overlay = Boolean(photo)

  useEffect(() => {
    const root = rootRef.current
    const body = bodyRef.current
    const slot = slotRef.current
    if (!root || !body || !slot) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const maxAngle = still ? 0 : tilt
    const x = { p: 0, v: 0, target: 0 }
    const y = { p: 0, v: 0, target: 0 }
    const light = { p: 0, target: 0 }
    const pointer = { x: 0, y: 0 }
    const size = { width: 0, height: 0 }
    let canvas: HTMLCanvasElement | null = null
    let renderer: ReturnType<typeof createPlateRenderer> = null
    let visible = false
    let swept = false
    let slowUntil = 0
    let touchId: number | null = null
    let raf = 0
    let last = 0

    const resize = () => {
      size.width = body.offsetWidth
      size.height = body.offsetHeight
      if (!canvas) return
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(size.width * scale))
      canvas.height = Math.max(1, Math.round(size.height * scale))
    }

    const frame = (now: number) => {
      raf = 0
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const slow = now < slowUntil
      const stiffness = slow ? 24 : 120
      const damping = slow ? 9 : 16
      const steps = Math.max(1, Math.ceil(dt * 120))
      const h = dt / steps
      for (let i = 0; i < steps; i++) {
        for (const axis of [x, y]) {
          axis.v += (stiffness * (axis.target - axis.p) - damping * axis.v) * h
          axis.p += axis.v * h
        }
      }
      const tau = light.target > light.p ? 0.18 : slow ? 0.9 : 0.45
      light.p += (light.target - light.p) * (1 - Math.exp(-dt / tau))

      const moving =
        [x, y].some((a) => Math.abs(a.target - a.p) > 0.0005 || Math.abs(a.v) > 0.0005) ||
        Math.abs(light.target - light.p) > 0.002
      if (!moving) {
        for (const axis of [x, y]) {
          axis.p = axis.target
          axis.v = 0
        }
        light.p = light.target
      }

      const flat = x.p === 0 && y.p === 0
      body.style.transform = flat
        ? ''
        : `rotateX(${(y.p * maxAngle).toFixed(3)}deg) rotateY(${(-x.p * maxAngle).toFixed(3)}deg)`
      if (size.width && size.height) {
        renderer?.render({
          ...size,
          rotateX: (y.p * maxAngle * Math.PI) / 180,
          rotateY: (-x.p * maxAngle * Math.PI) / 180,
          glare: glare * light.p,
          pointerX: pointer.x,
          pointerY: pointer.y,
        })
      }
      if (moving && visible) raf = requestAnimationFrame(frame)
    }

    const wake = () => {
      if (raf || !visible) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }

    // Canvas tạo khi thẻ sắp vào màn hình, tự dựng lại nếu trình duyệt thu hồi WebGL
    const mount = () => {
      const next = document.createElement('canvas')
      next.className = 'block size-full'
      next.addEventListener('webglcontextlost', (e) => {
        e.preventDefault()
        renderer = null
      })
      next.addEventListener('webglcontextrestored', () => {
        if (canvas !== next) return
        next.remove()
        mount()
      })
      canvas = next
      renderer = createPlateRenderer(next, {
        base: toLinearRgb(colors.charcoal),
        tint: [1, 1, 1],
        metalness,
        roughness,
        blurStrength,
        shine,
        warp: 0.6,
        bevel: 3,
        radius: RADIUS,
        overlay,
      })
      if (!renderer) return
      slot.append(next)
      resize()
      if (reflection) {
        const image = new Image()
        image.onload = () => {
          if (canvas !== next) return
          renderer?.setReflection(image)
          wake()
        }
        image.src = reflection
      }
      wake()
    }

    const release = () => {
      x.target = 0
      y.target = 0
      light.target = 0
      wake()
    }

    const aimAt = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect()
      const nx = Math.min(1, Math.max(-1, ((event.clientX - rect.left) / rect.width) * 2 - 1))
      const ny = Math.min(1, Math.max(-1, ((event.clientY - rect.top) / rect.height) * 2 - 1))
      pointer.x = (nx * size.width) / 2
      pointer.y = (ny * size.height) / 2
      x.target = nx
      y.target = ny
      light.target = 1
      slowUntil = 0
      wake()
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || e.pointerId === touchId) aimAt(e)
    }
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') release()
    }
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return
      touchId = e.pointerId
      aimAt(e)
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== touchId) return
      touchId = null
      release()
    }

    const events = new AbortController()
    if (!still) {
      const options = { signal: events.signal }
      root.addEventListener('pointermove', onMove, options)
      root.addEventListener('pointerleave', onLeave, options)
      root.addEventListener('pointerdown', onDown, options)
      root.addEventListener('pointerup', onUp, options)
      root.addEventListener('pointercancel', onUp, options)
    }

    const sizes = new ResizeObserver(() => {
      resize()
      wake()
    })
    sizes.observe(body)

    const near = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !canvas) mount()
        wake()
      },
      { rootMargin: '300px' },
    )
    near.observe(root)

    // Lượt quét sáng đầu tiên, chờ thẻ hiện đủ rõ
    const entrance = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || swept) return
        swept = true
        entrance.disconnect()
        if (light.target) return
        x.p = 0.62
        y.p = -0.55
        light.p = 1
        pointer.x = 0.31 * size.width
        pointer.y = -0.275 * size.height
        slowUntil = performance.now() + SWEEP_MS
        wake()
      },
      { threshold: 0.3 },
    )
    if (!still) entrance.observe(root)

    return () => {
      cancelAnimationFrame(raf)
      events.abort()
      sizes.disconnect()
      near.disconnect()
      entrance.disconnect()
      renderer?.dispose()
      canvas?.remove()
      canvas = null
      renderer = null
      body.style.transform = ''
    }
  }, [overlay, reflection, metalness, roughness, blurStrength, shine, glare, tilt])

  return (
    <div ref={rootRef} className={`touch-pan-y touch-pinch-zoom perspective-[900px] ${className}`}>
      <div ref={bodyRef} className="relative isolate size-full overflow-hidden rounded-md bg-charcoal">
        {photo}
        <div ref={slotRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />
        <div data-dark className={`relative ${contentClassName}`}>
          {children}
        </div>
        {/* Viền sáng mảnh quanh mép tấm */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] inset-ring inset-ring-white/10"
        />
      </div>
    </div>
  )
}
