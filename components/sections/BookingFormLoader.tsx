'use client'

import dynamic from 'next/dynamic'

/**
 * Form đặt lịch chỉ render phía trình duyệt: lịch trống & DatePicker phụ thuộc "hôm nay",
 * không được đưa vào static shell khi prerender (cacheComponents).
 */
const BookingForm = dynamic(() => import('./BookingForm'), {
  ssr: false,
  loading: () => (
    <div className="rounded-md border border-line bg-paper p-5 sm:p-8 xl:p-10" aria-busy="true">
      <div className="h-5 w-40 animate-pulse rounded bg-beige/60" />
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="aspect-4/3 animate-pulse rounded-md bg-beige/60" />
        ))}
      </div>
      <div className="mt-8 h-12 w-full max-w-80 animate-pulse rounded-md bg-beige/60" />
      <div className="mt-6 h-40 animate-pulse rounded-md bg-beige/40" />
    </div>
  ),
})

export default function BookingFormLoader() {
  return <BookingForm />
}
