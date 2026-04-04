'use client'

import { useEffect, useState } from 'react'
import PageHeader from '@/components/shared/PageHeader'
import SummaryCards from '@/components/dashboard/SummaryCards'
import MonthlyTrendChart from '@/components/dashboard/MonthlyTrendChart'
import CategoryBreakdownChart from '@/components/dashboard/CategoryBreakdownChart'
import NetBalanceChart from '@/components/dashboard/NetBalanceChart'
import RecentRecordsTable from '@/components/dashboard/RecentRecordsTable'
import LoadingSkeleton from '@/components/shared/LoadingSkeleton'
import { useDashboard } from '@/hooks/useDashboard'
import { DashboardSummary, CategoryTotal, MonthlyTrend, FinancialRecord } from '@/types'
import { formatDate } from '@/lib/utils'

export default function DashboardPage() {
  const { fetchSummary, fetchCategories, fetchTrends, fetchRecent } = useDashboard()

  const [summary, setSummary] = useState<DashboardSummary | null>(null)
  const [categories, setCategories] = useState<CategoryTotal[]>([])
  const [trends, setTrends] = useState<MonthlyTrend[]>([])
  const [recent, setRecent] = useState<{ count: number; data: FinancialRecord[] } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        const [summaryData, categoriesData, trendsData, recentData] = await Promise.all([
          fetchSummary(),
          fetchCategories(),
          fetchTrends(6),
          fetchRecent(5),
        ])
        setSummary(summaryData)
        setCategories(categoriesData || [])
        setTrends(trendsData || [])
        setRecent(recentData)
      } catch (error) {
        console.error('Failed to load dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [fetchSummary, fetchCategories, fetchTrends, fetchRecent])

  const today = formatDate(new Date().toISOString())

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle={`Overview as of ${today}`}
      />

      {loading ? (
        <>
          <LoadingSkeleton type="cards" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <LoadingSkeleton type="chart" />
            <LoadingSkeleton type="chart" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <LoadingSkeleton type="chart" />
            <div className="h-64">
              <LoadingSkeleton type="table" rows={5} />
            </div>
          </div>
        </>
      ) : (
        <>
          {summary && <SummaryCards summary={summary} />}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <MonthlyTrendChart data={trends} />
            <CategoryBreakdownChart data={categories} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <NetBalanceChart data={trends} />
            {recent && <RecentRecordsTable records={recent.data} />}
          </div>
        </>
      )}
    </div>
  )
}