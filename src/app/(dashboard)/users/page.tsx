'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import axios from 'axios'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'
import UsersTable from '@/components/users/UsersTable'
import CreateUserDialog from '@/components/users/CreateUserDialog'
import LoadingSkeleton from '@/components/shared/LoadingSkeleton'
import { useAuth } from '@/hooks/useAuth'
import { User } from '@/types'

export default function UsersPage() {
  const { user: currentUser, isAdmin } = useAuth()
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [createDialogOpen, setCreateDialogOpen] = useState(false)

  const fetchUsers = async () => {
    try {
      const response = await axios.get('/api/users')
      setUsers(response.data.data.users)
    } catch (error: any) {
      toast.error(error.response?.data?.message ?? 'Failed to fetch users')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (isAdmin) {
      fetchUsers()
    }
  }, [isAdmin])

  const handleCreateUser = async (data: {
    name: string
    email: string
    password: string
    role: 'admin' | 'analyst' | 'viewer'
  }) => {
    try {
      await axios.post('/api/users', data)
      toast.success('User created successfully')
      setCreateDialogOpen(false)
      fetchUsers()
    } catch (error: any) {
      toast.error(error.response?.data?.message ?? 'Failed to create user')
    }
  }

  const handleRoleChange = async (userId: string, newRole: 'admin' | 'analyst' | 'viewer') => {
    try {
      await axios.patch(`/api/users/${userId}/role`, { role: newRole })
      toast.success('User role updated successfully')
      fetchUsers()
    } catch (error: any) {
      toast.error(error.response?.data?.message ?? 'Failed to update user role')
    }
  }

  const handleStatusChange = async (userId: string, isActive: boolean) => {
    try {
      await axios.patch(`/api/users/${userId}/status`, { isActive })
      toast.success('User status updated successfully')
      fetchUsers()
    } catch (error: any) {
      toast.error(error.response?.data?.message ?? 'Failed to update user status')
    }
  }

  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Access denied. Admin privileges required.</p>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        title="Users"
        subtitle={`${users.length} total users`}
        action={
          <Button onClick={() => setCreateDialogOpen(true)} className="w-full sm:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            Create User
          </Button>
        }
      />

      {loading ? (
        <LoadingSkeleton type="table" rows={10} />
      ) : (
        <UsersTable
          users={users}
          onRoleChange={handleRoleChange}
          onStatusChange={handleStatusChange}
          currentUserId={currentUser?._id || ''}
        />
      )}

      <CreateUserDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        onSuccess={handleCreateUser}
      />
    </div>
  )
}
