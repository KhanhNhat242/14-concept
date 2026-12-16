'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

const INTRO_MS = 1200
const PUSH_STIFFNESS = 260
const PUSH_DAMPING = 17
const PRESS_EXTRA = 0.25

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max)

/** Cạnh khối giữ màu riêng, chỉ sẫm nhẹ ở lớp sát mặt chữ để mặt chữ luôn tách rõ, dễ đọc */
const layerColor = (depthColor: string, index: number, total: number) => {
  const faceMix = Math.round((1 - index / total) * 28)
  return `color-mix(in srgb, var(--color-charcoal) ${faceMix}%, ${depthColor})`
}

const rotate = (x: number, y: number, sink = 0) =>
  `rotateX(${x.toFixed(3)}deg) rotateY(${y.toFixed(3)}deg) translateZ(${(-sink).toFixed(4)}em)`

/**
 * Chữ khối 3D (theo DepthText của React Bits, không thêm thư viện): nhiều bản sao xếp lùi về sau,
 * nghiêng theo con trỏ, tự đung đưa khi không có chuột, lún xuống khi rê/nhấn vào chữ.
 * Chưa có JS thì là chữ phẳng bình thường; prefers-reduced-motion thì khối đứng yên.
 */
export default function DepthText({
  children,
  className = '',
  layers = 34,
  depth = 0.026,
  depthColor = 'var(--color-wood)',
  tilt = 7.5,
  smoothing = 0.14,
  perspective = 900,
  orbitSpeed = 0.35,
  hoverPush = 0.5,
}: {
  children: ReactNode
  className?: string
  layers?: number
  /** Khoảng cách giữa 2 lớp (em): 0.026em ≈ 2.4px ở cỡ chữ desktop, tự mỏng đi trên điện thoại */
  depth?: number
  depthColor?: string
  /** Góc nghiêng tối đa (độ) */
  tilt?: number
  smoothing?: number
  perspective?: number
  orbitSpeed?: number
  /** 0–1: độ lún khi rê chuột */
  hoverPush?: number
}) {
  const rootRef = useRef<HTMLSpanElement>(null)
  const stageRef = useRef<HTMLSpanElement>(null)
  const baseX = -tilt * 0.32
  const baseY = tilt * 0.42

  useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    if (!root || !stage) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stage.style.setProperty('--depth-grow', '1')
      return
    }

    const canTrack = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const extent = layers * depth
    const current = { x: baseX, y: baseY }
    const target = { x: baseX, y: baseY }
    const startTime = performance.now()
    let frame = 0
    let last = 0
    let intro = 0
    let push = 0
    let velocity = 0
    let tracking = false
    let hovered = false
    let pressed = false

    const tick = (now: number) => {
      const delta = last ? Math.min(now - last, 50) : 16
      last = now
      intro = Math.min(1, intro + delta / INTRO_MS)

      if (!tracking) {
        const orbit = ((now - startTime) / 1000) * orbitSpeed * Math.PI * 2
        const amount = tilt * (canTrack ? 0.18 : 0.55)
        target.x = baseX + Math.sin(orbit) * amount
        target.y = baseY + Math.cos(orbit * 0.85) * amount
      }
      current.x += (target.x - current.x) * smoothing
      current.y += (target.y - current.y) * smoothing

      // Lò xo cho độ lún, chia nhỏ bước để ổn định khi rớt khung hình
      const goal = hovered || pressed ? Math.min(1, hoverPush + (pressed ? PRESS_EXTRA : 0)) : 0
      for (let rest = delta / 1000; rest > 0; rest -= 1 / 120) {
        const step = Math.min(rest, 1 / 120)
        velocity += (PUSH_STIFFNESS * (goal - push) - PUSH_DAMPING * velocity) * step
        push += velocity * step
      }
      const sink = clamp(push, -0.25, 1)

      stage.style.setProperty('--depth-grow', ((1 - (1 - intro) ** 3) * (1 - sink)).toFixed(4))
      stage.style.transform = rotate(current.x, current.y, sink * extent)
      frame = requestAnimationFrame(tick)
    }

    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect()
      tracking = true
      target.x = baseX - clamp((e.clientY - (r.top + r.height / 2)) / (r.height * 0.8), -1, 1) * tilt
      target.y = baseY + clamp((e.clientX - (r.left + r.width / 2)) / (r.width * 0.8), -1, 1) * tilt
    }
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) tracking = false
    }
    const onBlur = () => {
      tracking = false
    }
    const onEnter = (e: PointerEvent) => {
      hovered = e.pointerType !== 'touch'
    }
    const onLeave = () => {
      hovered = false
      pressed = false
    }
    const onDown = () => {
      pressed = true
    }
    const onUp = () => {
      pressed = false
    }

    const abort = new AbortController()
    const { signal } = abort
    if (canTrack) {
      window.addEventListener('pointermove', onMove, { signal })
      window.addEventListener('pointerout', onOut, { signal })
      window.addEventListener('blur', onBlur, { signal })
    }
    root.addEventListener('pointerenter', onEnter, { signal })
    root.addEventListener('pointerleave', onLeave, { signal })
    root.addEventListener('pointerdown', onDown, { signal })
    root.addEventListener('pointerup', onUp, { signal })
    root.addEventListener('pointercancel', onLeave, { signal })

    // Chỉ chạy khi chữ còn trong màn hình
    const observer = new IntersectionObserver(([entry]) => {
      stop()
      if (entry.isIntersecting) {
        last = 0
        frame = requestAnimationFrame(tick)
      }
    })
    observer.observe(root)

    return () => {
      abort.abort()
      observer.disconnect()
      stop()
    }
  }, [baseX, baseY, depth, hoverPush, layers, orbitSpeed, smoothing, tilt])

  return (
    <span ref={rootRef} className={`depth-text ${className}`} style={{ perspective: `${perspective}px` }}>
      <span
        ref={stageRef}
        className="depth-text-stage"
        style={{ transform: rotate(baseX, baseY), '--depth-grow': 0 } as CSSProperties}
      >
        {Array.from({ length: layers }, (_, i) => {
          const index = layers - i
          return (
            <span
              key={index}
              aria-hidden="true"
              className="depth-text-layer"
              style={{
                color: layerColor(depthColor, index, layers),
                transform: `translateZ(calc(var(--depth-grow) * ${(-index * depth).toFixed(4)}em))`,
              }}
            >
              {children}
            </span>
          )
        })}
        <span className="depth-text-face">{children}</span>
      </span>
    </span>
  )
}
