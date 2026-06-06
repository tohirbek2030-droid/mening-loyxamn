'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Hexagon, LayoutDashboard, Users, UserCheck,
  Briefcase, Phone, CheckSquare, Settings, ChevronLeft, ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useSidebar } from '@/context/SidebarContext'

const topNav = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
  { icon: Users,           label: 'Teams',     href: '/teams' },
  { icon: UserCheck,       label: 'Employees', href: '/employees' },
  { icon: Briefcase,       label: 'Projects',  href: '/projects' },
]

const bottomNav = [
  { icon: Phone,       label: 'Meetings', href: '/meetings' },
  { icon: CheckSquare, label: 'Tasks',    href: '/tasks' },
  { icon: Settings,    label: 'Settings', href: '/settings' },
]

export default function Sidebar() {
  const { isOpen, toggle } = useSidebar()
  const pathname = usePathname()

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : (pathname ?? '').startsWith(href)

  return (
    <aside
      className={cn(
        'relative flex flex-col rounded-[24px] py-7 transition-all duration-300 ease-in-out',
        isOpen ? 'w-[220px] min-w-[220px] px-4' : 'w-[72px] min-w-[72px] px-3'
      )}
      style={{ background: 'var(--surface)', boxShadow: 'var(--shadow-card)' }}
    >
      {/* Toggle button */}
      <button
        onClick={toggle}
        aria-label={isOpen ? 'Yopish' : 'Ochish'}
        className="absolute -right-3 top-8 z-10 w-6 h-6 rounded-full flex items-center justify-center
                   border transition-all duration-200 hover:scale-110"
        style={{
          background: 'var(--surface)',
          borderColor: 'var(--border)',
          color: 'var(--text-muted)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        {isOpen ? <ChevronLeft size={13} /> : <ChevronRight size={13} />}
      </button>

      {/* Logo */}
      <div className={cn('flex items-center pb-5 overflow-hidden', isOpen ? 'gap-3 px-3' : 'justify-center px-0')}>
        <div
          className="w-[34px] h-[34px] min-w-[34px] rounded-[10px] flex items-center justify-center"
          style={{ background: 'var(--primary)' }}
        >
          <Hexagon size={18} fill="white" color="white" />
        </div>
        <span
          className={cn(
            'text-xl font-bold tracking-tight whitespace-nowrap transition-all duration-200',
            isOpen ? 'opacity-100 w-auto' : 'opacity-0 w-0'
          )}
          style={{ color: 'var(--primary)' }}
        >
          Teamify
        </span>
      </div>

      {/* Top Nav */}
      <nav className="flex flex-col gap-0.5">
        {topNav.map(({ icon: Icon, label, href }) => (
          <Link
            key={href}
            href={href}
            title={!isOpen ? label : undefined}
            className={cn(
              'nav-item transition-all duration-200',
              isActive(href) && 'active',
              !isOpen && 'justify-center px-0'
            )}
          >
            <Icon size={20} className="min-w-[20px]" />
            <span
              className={cn(
                'whitespace-nowrap transition-all duration-200 overflow-hidden',
                isOpen ? 'opacity-100 max-w-[160px]' : 'opacity-0 max-w-0'
              )}
            >
              {label}
            </span>
          </Link>
        ))}
      </nav>

      {/* Divider */}
      <div className="h-px mx-2 my-2" style={{ background: 'var(--border)' }} />

      {/* Bottom Nav */}
      <nav className="flex flex-col gap-0.5">
        {bottomNav.map(({ icon: Icon, label, href }) => (
          <Link
            key={href}
            href={href}
            title={!isOpen ? label : undefined}
            className={cn(
              'nav-item transition-all duration-200',
              isActive(href) && 'active',
              !isOpen && 'justify-center px-0'
            )}
          >
            <Icon size={20} className="min-w-[20px]" />
            <span
              className={cn(
                'whitespace-nowrap transition-all duration-200 overflow-hidden',
                isOpen ? 'opacity-100 max-w-[160px]' : 'opacity-0 max-w-0'
              )}
            >
              {label}
            </span>
          </Link>
        ))}
      </nav>

      {/* Pyramid Card — only when open */}
      <div
        className={cn(
          'mt-auto rounded-2xl text-center overflow-hidden transition-all duration-300',
          isOpen ? 'p-4 opacity-100 max-h-[200px]' : 'p-0 opacity-0 max-h-0'
        )}
        style={{ background: 'var(--primary-bg)' }}
      >
        <div className="flex items-center justify-center h-[88px] mb-3">
          <div
            className="w-0 h-0"
            style={{
              borderLeft: '42px solid transparent',
              borderRight: '42px solid transparent',
              borderBottom: '76px solid var(--primary)',
              opacity: 0.75,
              filter: 'drop-shadow(0 8px 16px rgba(108,99,255,0.35))',
            }}
          />
        </div>
        <button
          className="w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
          style={{ background: 'var(--surface)', color: 'var(--primary)', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans' }}
          onMouseOver={e => {
            (e.currentTarget as HTMLButtonElement).style.background = 'var(--primary)'
            ;(e.currentTarget as HTMLButtonElement).style.color = 'white'
          }}
          onMouseOut={e => {
            (e.currentTarget as HTMLButtonElement).style.background = 'var(--surface)'
            ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--primary)'
          }}
        >
          Share Your Thoughts
        </button>
      </div>
    </aside>
  )
}
