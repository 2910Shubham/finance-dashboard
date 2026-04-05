'use client'

import { useEffect, useMemo } from 'react'
import { usePathname } from 'next/navigation'
import { ChevronRight, Menu } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import RoleBadge from '@/components/users/RoleBadge'

function getPageTitle(pathname: string): string {
  if (pathname.startsWith('/dashboard')) return 'Dashboard'
  if (pathname.startsWith('/records')) return 'Records'
  if (pathname.startsWith('/users')) return 'Users'
  return 'Dashboard'
}

interface TopbarProps {
  onMenuClick?: () => void
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const pathname = usePathname()
  const { user } = useAuth()
  const title = getPageTitle(pathname)

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase() || 'U'

  const formattedDate = useMemo(() => {
    return new Intl.DateTimeFormat('en-GB', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date())
  }, [])

  useEffect(() => {
    const titleMap: Record<string, string> = {
      Dashboard: 'Dashboard - Finance Dashboard',
      Records: 'Records - Finance Dashboard',
      Users: 'Users - Finance Dashboard',
    }
    document.title = titleMap[title] || 'Finance Dashboard'
  }, [title])

  return (
    <div className="h-14 bg-white border-b border-zinc-200 px-4 md:px-6 flex items-center justify-between">
      <div className="flex items-center gap-3 text-sm text-zinc-500">
        <button
          type="button"
          onClick={onMenuClick}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-50"
          aria-label="Open navigation"
        >
          <Menu className="h-4 w-4" />
        </button>
        <div className="hidden sm:flex items-center">
          <span>Finance Dashboard</span>
          <ChevronRight className="h-3.5 w-3.5 mx-2 text-zinc-400" />
          <span className="text-zinc-900 font-semibold">{title}</span>
        </div>
        <div className="sm:hidden text-zinc-900 font-semibold">{title}</div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex text-xs text-zinc-500 bg-zinc-50 border border-zinc-200 px-3 py-1 rounded-full">
          {formattedDate}
        </div>
        <div className="hidden sm:block h-5 border-l border-zinc-200" />
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-violet-600 text-white text-xs font-medium flex items-center justify-center">
            {initials}
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-sm font-medium text-zinc-800">{user?.name || 'User'}</span>
            <RoleBadge role={user?.role || 'viewer'} />
          </div>
        </div>
      </div>
    </div>
  )
}
