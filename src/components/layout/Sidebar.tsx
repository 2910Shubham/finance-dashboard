'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, FileText, Users, LogOut } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Records', href: '/records', icon: FileText },
  { name: 'Users', href: '/users', icon: Users, adminOnly: true },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user, isAdmin, logout } = useAuth()

  return (
    <div className="w-64 bg-zinc-900 text-white flex flex-col">
      <div className="p-6">
        <h1 className="text-xl font-semibold">Finance Dashboard</h1>
      </div>

      <nav className="flex-1 px-4">
        <ul className="space-y-2">
          {navigation.map((item) => {
            if (item.adminOnly && !isAdmin) return null

            const isActive = pathname.startsWith(item.href)
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center px-4 py-2 rounded-lg transition-colors',
                    isActive
                      ? 'bg-white text-zinc-900'
                      : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
                  )}
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.name}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-zinc-800">
        <div className="mb-4">
          <p className="text-sm font-medium">{user?.name}</p>
          <p className="text-xs text-zinc-400 capitalize">{user?.role}</p>
        </div>
        <button
          onClick={logout}
          className="flex items-center w-full px-4 py-2 text-left text-zinc-300 hover:bg-zinc-800 hover:text-white rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4 mr-3" />
          Logout
        </button>
      </div>
    </div>
  )
}