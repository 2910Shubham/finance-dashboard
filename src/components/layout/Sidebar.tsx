'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Receipt, Users2, LogOut } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Records', href: '/records', icon: Receipt },
  { name: 'Users', href: '/users', icon: Users2, adminOnly: true },
]

interface SidebarProps {
  onNavigate?: () => void
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname()
  const { user, isAdmin, logout } = useAuth()

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase() || 'U'

  const handleLogout = () => {
    logout()
    onNavigate?.()
  }

  return (
    <aside className="flex h-full w-64 flex-col bg-zinc-950 text-white">
      <div className="h-14 border-b border-zinc-800 px-4 flex items-center gap-3">
        <div className="h-7 w-7 rounded bg-violet-500" />
        <span className="text-sm font-semibold text-white">Finance Dashboard</span>
      </div>

      <nav className="mt-2 px-3 flex-1 overflow-y-auto pb-4">
        <p className="px-2 mb-1 mt-4 text-[10px] font-medium text-zinc-500 tracking-widest uppercase">
          Navigation
        </p>
        <ul className="space-y-1">
          {navigation.map((item) => {
            if (item.adminOnly && !isAdmin) return null
            const isActive = pathname.startsWith(item.href)
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors duration-150',
                    isActive
                      ? 'bg-zinc-800 text-white font-medium'
                      : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                  )}
                >
                  <item.icon className={cn('h-4 w-4', isActive ? 'text-white' : 'text-zinc-400')} />
                  {item.name}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="w-full border-t border-zinc-800 p-3">
        <div className="flex items-center gap-3 p-2">
          <div className="h-8 w-8 rounded-full bg-violet-600 text-white text-xs font-medium flex items-center justify-center">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm text-white font-medium truncate">{user?.name || 'User'}</p>
            <p className="text-xs text-zinc-400 capitalize">{user?.role || 'viewer'}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="mt-1 w-full flex items-center gap-2 px-3 py-2 text-sm text-zinc-400 hover:text-red-400 hover:bg-zinc-800 rounded-lg transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </aside>
  )
}
