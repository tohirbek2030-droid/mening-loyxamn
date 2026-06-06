'use client'

import { statsData } from '@/lib/data'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export default function StatsCards() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <div className="flex flex-col gap-3 w-[220px] min-w-[220px] animate-slide-up animate-fill-both animate-delay-300">
      {statsData.map(({ key, value, label, sub, bg, bgDark, valueColor }, i) => (
        <div
          key={key}
          className="rounded-2xl px-5 py-4 text-center"
          style={{ background: mounted && resolvedTheme === 'dark' ? bgDark : bg }}
        >
          <div className="text-2xl font-extrabold tracking-tight mb-1" style={{ color: valueColor }}>
            {value}
          </div>
          <div className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
            {label}
          </div>
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {sub}
          </div>
        </div>
      ))}
    </div>
  )
}
