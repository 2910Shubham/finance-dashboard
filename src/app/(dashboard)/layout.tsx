'use client'

import { ReactNode, useState } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import Topbar from '@/components/layout/Topbar'
import DashboardShell from '@/components/layout/DashboardShell'
import { cn } from '@/lib/utils'

interface DashboardLayoutProps {
  children: ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isNavOpen, setIsNavOpen] = useState(false)

  const closeNav = () => setIsNavOpen(false)

  return (
    <div className="min-h-screen bg-zinc-50">
      <div
        className={cn(
          'fixed inset-0 z-40 bg-black/40 transition-opacity md:hidden',
          isNavOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
        onClick={closeNav}
      />

      <div
        className={cn(
          'fixed left-0 top-0 z-50 h-full w-64 transform bg-zinc-950 transition-transform duration-200 md:translate-x-0',
          isNavOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <Sidebar onNavigate={closeNav} />
      </div>

      <div className="flex min-h-screen flex-col md:pl-64">
        <div className="sticky top-0 z-30 md:fixed md:left-64 md:right-0">
          <Topbar onMenuClick={() => setIsNavOpen(true)} />
        </div>
        <div className="flex-1 md:pt-14">
          <DashboardShell>{children}</DashboardShell>
        </div>
      </div>
    </div>
  )
}
