'use client'

import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { site } from '@/data/site'
import { trackContact, type ContactChannel } from '@/lib/pixel'

const hrefs: Record<ContactChannel, string> = {
  zalo: site.zaloUrl,
  messenger: site.messengerUrl,
  phone: site.phoneTel,
}

/** Link liên hệ (Zalo / Messenger / Gọi) có bắn event Pixel "Contact" – rule R6, F-10. */
export default function ContactLink({
  channel,
  children,
  ...rest
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { channel: ContactChannel; children: ReactNode }) {
  const external = channel !== 'phone'
  return (
    <a
      href={hrefs[channel]}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={() => trackContact(channel)}
      {...rest}
    >
      {children}
    </a>
  )
}
