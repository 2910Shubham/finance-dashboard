'use client'

import { TrendingUp, TrendingDown, Wallet, ReceiptText } from 'lucide-react'
import { DashboardSummary } from '@/types'
import StatCard from '@/components/shared/StatCard'
import { formatCurrency } from '@/lib/utils'

interface SummaryCardsProps {
  summary: DashboardSummary
}

export default function SummaryCards({ summary }: SummaryCardsProps) {
  const netBalanceColor = summary.netBalance >= 0 ? 'blue' : 'red'
  const netValueClass = summary.netBalance >= 0 ? 'text-emerald-600' : 'text-red-600'
  const incomeCount = summary.recordCount
  const expenseCount = summary.recordCount

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4">
      <StatCard
        title="Total Income"
        value={formatCurrency(summary.totalIncome)}
        subtitle={`${incomeCount} records this period`}
        icon={TrendingUp}
        accentColor="green"
      />
      <StatCard
        title="Total Expenses"
        value={formatCurrency(summary.totalExpenses)}
        subtitle={`${expenseCount} records this period`}
        icon={TrendingDown}
        accentColor="red"
      />
      <StatCard
        title="Net Balance"
        value={formatCurrency(summary.netBalance)}
        subtitle={summary.netBalance >= 0 ? 'Positive' : 'Negative'}
        icon={Wallet}
        accentColor={netBalanceColor}
        valueClassName={netValueClass}
      />
      <StatCard
        title="Total Records"
        value={summary.recordCount.toString()}
        subtitle="All time"
        icon={ReceiptText}
        accentColor="purple"
      />
    </div>
  )
}
