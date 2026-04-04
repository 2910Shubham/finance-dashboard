'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { User } from '@/types'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get('/api/auth/me')
        setUser(response.data.data.user)
      } catch (error) {
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    }

    fetchUser()
  }, [])

  const role = user?.role || null
  const isAdmin = role === 'admin'
  const isAnalyst = role === 'analyst'
  const isViewer = role === 'viewer'

  const logout = async () => {
    try {
      await axios.post('/api/auth/logout')
      setUser(null)
      router.push('/login')
    } catch (error) {
      console.error('Logout error:', error)
      // Still clear user and redirect
      setUser(null)
      router.push('/login')
    }
  }

  return {
    user,
    role,
    isAdmin,
    isAnalyst,
    isViewer,
    isLoading,
    logout,
  }
}