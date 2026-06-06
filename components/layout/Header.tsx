'use client'

import { Search, Bell, Menu } from 'lucide-react'
import Image from 'next/image'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { useSidebar } from '@/context/SidebarContext'

interface HeaderProps {
  title?: string
  subtitle?: string
}

export default function Header({ title = 'Good Morning, Anima', subtitle = 'Hope you have a good day' }: HeaderProps) {
  const { toggle } = useSidebar()

  return (
    <header className="flex items-center justify-between pb-7 animate-fade-in animate-fill-both">
      <div className="flex items-center gap-4">
        {/* Hamburger */}
        <button
          onClick={toggle}
          aria-label="Toggle sidebar"
          className="icon-btn"
        >
          <Menu size={18} />
        </button>

        <div>
          <h1
            className="text-2xl font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {title}
          </h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>
            {subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />

        <button className="icon-btn">
          <Search size={18} />
        </button>

        <button className="icon-btn relative">
          <Bell size={18} />
          <span
            className="absolute top-2 right-2 w-2 h-2 rounded-full border-2"
            style={{ background: 'var(--accent-orange)', borderColor: 'var(--surface)' }}
          />
        </button>

        <div className="flex items-center gap-2 cursor-pointer">
          <div
            className="w-10 h-10 rounded-full overflow-hidden border-2"
            style={{ borderColor: 'var(--primary-bg)' }}
          >
            <Image
              src="https://i.pravatar.cc/40?img=47"
              alt="User avatar"
              width={40}
              height={40}
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  )
}
