'use client'

import { User } from '@/types'
import { formatDate } from '@/lib/utils'
import EmptyState from '@/components/shared/EmptyState'
import { Users as UsersIcon } from 'lucide-react'
import RoleBadge from '@/components/users/RoleBadge'

interface UsersTableProps {
  users: User[]
  onRoleChange: (userId: string, role: 'admin' | 'analyst' | 'viewer') => void
  onStatusChange: (userId: string, isActive: boolean) => void
  currentUserId: string
}

export default function UsersTable({ users, onRoleChange, onStatusChange, currentUserId }: UsersTableProps) {
  if (!users || users.length === 0) {
    return (
      <EmptyState
        title="No users found"
        description="No users have been created yet."
        icon={UsersIcon}
      />
    )
  }

  const roleAvatarClass = (role: User['role']) => {
    switch (role) {
      case 'admin':
        return 'bg-violet-100 text-violet-700'
      case 'analyst':
        return 'bg-blue-100 text-blue-700'
      case 'viewer':
      default:
        return 'bg-zinc-100 text-zinc-700'
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-zinc-100 overflow-hidden shadow-sm">
      <div className="divide-y divide-zinc-100 md:hidden">
        {users.map((user) => {
          const initials = user.name
            ?.split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase() || 'U'

          const isOwnAccount = user._id === currentUserId
          const statusDotClass = user.isActive ? 'bg-emerald-500' : 'bg-zinc-400'
          const statusBadgeClass = user.isActive
            ? 'bg-emerald-50 text-emerald-700'
            : 'bg-zinc-100 text-zinc-500'

          return (
            <div key={user._id} className="p-4">
              <div className="flex items-start gap-3">
                <div className={`h-9 w-9 rounded-full text-xs font-medium flex items-center justify-center ${roleAvatarClass(user.role)}`}>
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-zinc-800 truncate">{user.name}</p>
                      <p className="text-xs text-zinc-500 truncate">{user.email}</p>
                    </div>
                    <RoleBadge role={user.role} />
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-xs text-zinc-500">
                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full inline-flex items-center ${statusBadgeClass}`}>
                      <span className={`w-1.5 h-1.5 rounded-full inline-block mr-1 ${statusDotClass}`} />
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                    <span className="text-zinc-400">•</span>
                    <span>Created {formatDate(user.createdAt)}</span>
                  </div>
                  <div className="mt-3 flex flex-col gap-2">
                    <select
                      value={user.role}
                      onChange={(e) => onRoleChange(user._id, e.target.value as User['role'])}
                      disabled={isOwnAccount}
                      className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-xs text-zinc-700 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 disabled:opacity-60"
                    >
                      <option value="admin">Admin</option>
                      <option value="analyst">Analyst</option>
                      <option value="viewer">Viewer</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => onStatusChange(user._id, !user.isActive)}
                      disabled={isOwnAccount}
                      title={isOwnAccount ? 'Cannot modify your own account' : undefined}
                      className={`h-9 w-full rounded-lg text-xs font-medium border transition-colors disabled:opacity-60 ${
                        user.isActive
                          ? 'border-red-200 text-red-600 hover:bg-red-50'
                          : 'border-emerald-200 text-emerald-600 hover:bg-emerald-50'
                      }`}
                    >
                      {user.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="hidden md:block">
        <table className="w-full">
          <thead className="bg-zinc-50 border-b border-zinc-100">
            <tr>
              <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3">User</th>
              <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3">Email</th>
              <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3">Role</th>
              <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3">Status</th>
              <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3">Created</th>
              <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const initials = user.name
                ?.split(' ')
                .map((n) => n[0])
                .join('')
                .toUpperCase() || 'U'

              const isOwnAccount = user._id === currentUserId
              const statusDotClass = user.isActive ? 'bg-emerald-500' : 'bg-zinc-400'
              const statusBadgeClass = user.isActive
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-zinc-100 text-zinc-500'

              return (
                <tr key={user._id} className="hover:bg-zinc-50/80 transition-colors">
                  <td className="text-sm text-zinc-700 px-4 py-3.5 border-b border-zinc-50">
                    <div className="flex items-center gap-3">
                      <div className={`h-8 w-8 rounded-full text-xs font-medium flex items-center justify-center ${roleAvatarClass(user.role)}`}>
                        {initials}
                      </div>
                      <span className="font-medium text-zinc-800">{user.name}</span>
                    </div>
                  </td>
                  <td className="text-sm text-zinc-600 px-4 py-3.5 border-b border-zinc-50">
                    {user.email}
                  </td>
                  <td className="text-sm px-4 py-3.5 border-b border-zinc-50">
                    <RoleBadge role={user.role} />
                  </td>
                  <td className="text-sm px-4 py-3.5 border-b border-zinc-50">
                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full inline-flex items-center ${statusBadgeClass}`}>
                      <span className={`w-1.5 h-1.5 rounded-full inline-block mr-1 ${statusDotClass}`} />
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="text-sm text-zinc-500 px-4 py-3.5 border-b border-zinc-50">
                    {formatDate(user.createdAt)}
                  </td>
                  <td className="text-sm text-zinc-700 px-4 py-3.5 border-b border-zinc-50">
                    <div className="flex items-center gap-2">
                      <select
                        value={user.role}
                        onChange={(e) => onRoleChange(user._id, e.target.value as User['role'])}
                        disabled={isOwnAccount}
                        className="h-8 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs text-zinc-700 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 disabled:opacity-60"
                      >
                        <option value="admin">Admin</option>
                        <option value="analyst">Analyst</option>
                        <option value="viewer">Viewer</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => onStatusChange(user._id, !user.isActive)}
                        disabled={isOwnAccount}
                        title={isOwnAccount ? 'Cannot modify your own account' : undefined}
                        className={`h-8 px-3 rounded-lg text-xs font-medium border transition-colors disabled:opacity-60 ${
                          user.isActive
                            ? 'border-red-200 text-red-600 hover:bg-red-50'
                            : 'border-emerald-200 text-emerald-600 hover:bg-emerald-50'
                        }`}
                      >
                        {user.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
