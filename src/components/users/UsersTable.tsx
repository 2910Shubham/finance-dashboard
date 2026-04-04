'use client'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { User } from '@/types'
import { formatDate } from '@/lib/utils'
import EmptyState from '@/components/shared/EmptyState'
import { Users as UsersIcon } from 'lucide-react'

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

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case 'admin': return 'default' // purple
      case 'analyst': return 'secondary' // blue
      case 'viewer': return 'outline' // gray
      default: return 'outline'
    }
  }

  const getRoleBadgeClass = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-800'
      case 'analyst': return 'bg-blue-100 text-blue-800'
      case 'viewer': return 'bg-gray-100 text-gray-800'
      default: return ''
    }
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>User</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Created</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => {
          const initials = user.name
            ?.split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase() || 'U'

          const isOwnAccount = user._id === currentUserId

          return (
            <TableRow key={user._id}>
              <TableCell>
                <div className="flex items-center space-x-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium">{user.name}</span>
                </div>
              </TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>
                <Badge
                  variant={getRoleBadgeVariant(user.role)}
                  className={getRoleBadgeClass(user.role)}
                >
                  {user.role}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge
                  variant={user.isActive ? 'default' : 'destructive'}
                  className={user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
                >
                  {user.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </TableCell>
              <TableCell>{formatDate(user.createdAt)}</TableCell>
              <TableCell>
                <div className="flex items-center space-x-2">
                  <Select
                    value={user.role}
                    onValueChange={(value: 'admin' | 'analyst' | 'viewer') => onRoleChange(user._id, value)}
                    disabled={isOwnAccount}
                  >
                    <SelectTrigger className="w-32" disabled={isOwnAccount}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="analyst">Analyst</SelectItem>
                      <SelectItem value="viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button
                    variant={user.isActive ? 'destructive' : 'default'}
                    size="sm"
                    onClick={() => onStatusChange(user._id, !user.isActive)}
                    disabled={isOwnAccount}
                    title={isOwnAccount ? 'Cannot modify your own account' : undefined}
                  >
                    {user.isActive ? 'Deactivate' : 'Activate'}
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}