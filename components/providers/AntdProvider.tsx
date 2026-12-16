'use client'

import type { ReactNode } from 'react'
import { ConfigProvider } from 'antd'
import viVN from 'antd/locale/vi_VN'
import dayjs from 'dayjs'
import 'dayjs/locale/vi'
import { colors } from '@/lib/tokens'

dayjs.locale('vi')

/** Theme antd khớp design token ở globals.css (rule R3/R4). */
export default function AntdProvider({ children }: { children: ReactNode }) {
  return (
    <ConfigProvider
      locale={viVN}
      theme={{
        token: {
          colorPrimary: colors.navy,
          colorText: colors.charcoal,
          colorTextSecondary: colors.inkSoft,
          colorBorder: colors.inkSoft,
          colorBgContainer: '#FFFFFF',
          colorError: colors.error,
          borderRadius: 6,
          controlHeight: 48,
          fontSize: 15,
          fontFamily: 'var(--font-be-vietnam), ui-sans-serif, system-ui, sans-serif',
        },
        components: {
          Form: { labelColor: colors.charcoal, itemMarginBottom: 20, verticalLabelPadding: '0 0 8px' },
          Checkbox: { controlInteractiveSize: 22 },
          DatePicker: { activeBorderColor: colors.navy, hoverBorderColor: colors.wood },
          Input: { activeBorderColor: colors.navy, hoverBorderColor: colors.wood },
          InputNumber: { activeBorderColor: colors.navy, hoverBorderColor: colors.wood },
        },
      }}
    >
      {children}
    </ConfigProvider>
  )
}
