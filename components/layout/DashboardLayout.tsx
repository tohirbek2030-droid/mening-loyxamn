'use client'

import { ReactNode } from 'react'
import { SidebarProvider } from '@/context/SidebarContext'
import Sidebar from '@/components/layout/Sidebar'
import Header from '@/components/layout/Header'

interface DashboardLayoutProps {
  children?: ReactNode
  title?: string
  subtitle?: string
}

export default function DashboardLayout({ children, title, subtitle }: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <div
        className="min-h-screen flex items-stretch justify-center p-6"
        style={{ background: 'var(--bg)' }}
      >
        <div className="flex gap-6 w-full max-w-[1380px]">

          {/* Collapsible Sidebar */}
          <Sidebar />

          {/* Main content area */}
          <main className="flex-1 flex flex-col min-w-0 transition-all duration-300">
            <Header title={title} subtitle={subtitle} />
            <div className="flex-1 flex flex-col gap-5">
              {children}
            </div>
          </main>

        </div>
      </div>
    </SidebarProvider>
  )
}
