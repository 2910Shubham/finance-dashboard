'use client'

import { usePathname } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import RoleBadge from '@/components/users/RoleBadge'

function getPageTitle(pathname: string): string {
  if (pathname.startsWith('/dashboard')) return 'Dashboard'
  if (pathname.startsWith('/records')) return 'Records'
  if (pathname.startsWith('/users')) return 'Users'
  return 'Dashboard'
}

export default function Topbar() {
  const pathname = usePathname()
  const { user } = useAuth()
  const title = getPageTitle(pathname)

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase() || 'U'

  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
            {initials}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{user?.name}</p>
            <RoleBadge role={user?.role || 'viewer'} />
          </div>
        </div>
      </div>
    </div>
  )
}