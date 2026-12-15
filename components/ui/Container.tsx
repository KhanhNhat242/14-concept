import type { ReactNode } from 'react'

/**
 * Khung lưới dùng chung cho mọi section.
 * Rộng tới 2200px + padding co giãn → màn hình lớn không bị dư khoảng trống hai bên.
 */
export default function Container({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[2200px] px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 ${className}`}
    >
      {children}
    </div>
  )
}
