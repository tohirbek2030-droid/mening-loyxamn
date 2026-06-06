'use client'

import { useTheme } from 'next-themes'
import { Sun, Moon, Monitor } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])
  if (!mounted) return <div className="w-10 h-10 rounded-xl bg-border/30 animate-pulse" />

  const options = [
    { value: 'light',  Icon: Sun,     label: 'Light' },
    { value: 'dark',   Icon: Moon,    label: 'Dark'  },
    { value: 'system', Icon: Monitor, label: 'System' },
  ]

  return (
    <div
      className="flex items-center gap-1 rounded-xl p-1 border"
      style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      {options.map(({ value, Icon, label }) => (
        <button
          key={value}
          onClick={() => setTheme(value)}
          title={label}
          className={cn(
            'w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200',
            theme === value
              ? 'bg-primary text-white shadow-primary shadow-sm'
              : 'text-text-muted hover:bg-primary-bg hover:text-primary'
          )}
          style={theme === value ? { background: 'var(--primary)', color: 'white' } : {}}
        >
          <Icon size={15} />
        </button>
      ))}
    </div>
  )
}
