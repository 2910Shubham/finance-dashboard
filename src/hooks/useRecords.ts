'use client'

import { useState } from 'react'
import axios from 'axios'
import { RecordsResponse, FinancialRecord } from '@/types'

interface Filters {
  type?: 'income' | 'expense'
  category?: string
  from?: string
  to?: string
  page?: number
  limit?: number
}

export function useRecords() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchRecords = async (filters: Filters = {}): Promise<RecordsResponse | null> => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams()
      if (filters.type) params.append('type', filters.type)
      if (filters.category) params.append('category', filters.category)
      if (filters.from) params.append('from', filters.from)
      if (filters.to) params.append('to', filters.to)
      if (filters.page) params.append('page', filters.page.toString())
      if (filters.limit) params.append('limit', filters.limit.toString())

      const response = await axios.get(`/api/records?${params}`)
      return response.data
    } catch (err: any) {
      const message = err.response?.data?.message ?? 'Something went wrong'
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }

  const createRecord = async (data: {
    amount: number
    type: 'income' | 'expense'
    category: string
    date: string
    notes?: string
  }): Promise<FinancialRecord | null> => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.post('/api/records', data)
      return response.data.data.record
    } catch (err: any) {
      const message = err.response?.data?.message ?? 'Something went wrong'
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }

  const updateRecord = async (
    id: string,
    data: Partial<{
      amount: number
      type: 'income' | 'expense'
      category: string
      date: string
      notes: string
    }>
  ): Promise<FinancialRecord | null> => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.patch(`/api/records/${id}`, data)
      return response.data.data.record
    } catch (err: any) {
      const message = err.response?.data?.message ?? 'Something went wrong'
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }

  const deleteRecord = async (id: string): Promise<boolean> => {
    setLoading(true)
    setError(null)
    try {
      await axios.delete(`/api/records/${id}`)
      return true
    } catch (err: any) {
      const message = err.response?.data?.message ?? 'Something went wrong'
      setError(message)
      return false
    } finally {
      setLoading(false)
    }
  }

  return {
    fetchRecords,
    createRecord,
    updateRecord,
    deleteRecord,
    loading,
    error,
  }
}