'use client'

import { TrendingUp, TrendingDown, Wallet, FileText } from 'lucide-react'
import { DashboardSummary } from '@/types'
import StatCard from '@/components/shared/StatCard'
import { formatCurrency } from '@/lib/utils'

interface SummaryCardsProps {
  summary: DashboardSummary
}

export default function SummaryCards({ summary }: SummaryCardsProps) {
  const netBalanceColor = summary.netBalance >= 0 ? 'blue' : 'red'

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatCard
        title="Total Income"
        value={formatCurrency(summary.totalIncome)}
        subtitle={`${summary.recordCount} records`}
        icon={TrendingUp}
        accentColor="green"
      />
      <StatCard
        title="Total Expenses"
        value={formatCurrency(summary.totalExpenses)}
        subtitle={`${summary.recordCount} records`}
        icon={TrendingDown}
        accentColor="red"
      />
      <StatCard
        title="Net Balance"
        value={formatCurrency(summary.netBalance)}
        subtitle={summary.netBalance >= 0 ? 'Positive' : 'Negative'}
        icon={Wallet}
        accentColor={netBalanceColor}
      />
      <StatCard
        title="Total Records"
        value={summary.recordCount.toString()}
        subtitle="All time"
        icon={FileText}
        accentColor="purple"
      />
    </div>
  )
}