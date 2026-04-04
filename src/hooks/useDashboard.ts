'use client'

import { useCallback, useState } from 'react'
import axios from 'axios'
import { DashboardSummary, CategoryTotal, MonthlyTrend, FinancialRecord } from '@/types'

export function useDashboard() {
  const [summaryLoading, setSummaryLoading] = useState(false)
  const [categoriesLoading, setCategoriesLoading] = useState(false)
  const [trendsLoading, setTrendsLoading] = useState(false)
  const [recentLoading, setRecentLoading] = useState(false)

  const [summaryError, setSummaryError] = useState<string | null>(null)
  const [categoriesError, setCategoriesError] = useState<string | null>(null)
  const [trendsError, setTrendsError] = useState<string | null>(null)
  const [recentError, setRecentError] = useState<string | null>(null)

  const fetchSummary = useCallback(async (): Promise<DashboardSummary | null> => {
    setSummaryLoading(true)
    setSummaryError(null)
    try {
      const response = await axios.get('/api/dashboard/summary')
      return response.data.data
    } catch (err: any) {
      const message = err.response?.data?.message ?? 'Something went wrong'
      setSummaryError(message)
      return null
    } finally {
      setSummaryLoading(false)
    }
  }, [])

  const fetchCategories = useCallback(async (): Promise<CategoryTotal[] | null> => {
    setCategoriesLoading(true)
    setCategoriesError(null)
    try {
      const response = await axios.get('/api/dashboard/categories')
      return response.data.data
    } catch (err: any) {
      const message = err.response?.data?.message ?? 'Something went wrong'
      setCategoriesError(message)
      return null
    } finally {
      setCategoriesLoading(false)
    }
  }, [])

  const fetchTrends = useCallback(async (months: number = 6): Promise<MonthlyTrend[] | null> => {
    setTrendsLoading(true)
    setTrendsError(null)
    try {
      const response = await axios.get(`/api/dashboard/trends?months=${months}`)
      return response.data.data
    } catch (err: any) {
      const message = err.response?.data?.message ?? 'Something went wrong'
      setTrendsError(message)
      return null
    } finally {
      setTrendsLoading(false)
    }
  }, [])

  const fetchRecent = useCallback(
    async (limit: number = 5): Promise<{ count: number; data: FinancialRecord[] } | null> => {
    setRecentLoading(true)
    setRecentError(null)
    try {
      const response = await axios.get(`/api/dashboard/recent?limit=${limit}`)
      return response.data.data
    } catch (err: any) {
      const message = err.response?.data?.message ?? 'Something went wrong'
      setRecentError(message)
      return null
    } finally {
      setRecentLoading(false)
    }
    },
    []
  )

  return {
    fetchSummary,
    fetchCategories,
    fetchTrends,
    fetchRecent,
    summaryLoading,
    categoriesLoading,
    trendsLoading,
    recentLoading,
    summaryError,
    categoriesError,
    trendsError,
    recentError,
  }
}
