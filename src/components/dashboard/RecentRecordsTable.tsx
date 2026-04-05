'use client'

import Link from 'next/link'
import { FinancialRecord } from '@/types'
import { formatShortDate, formatCurrency } from '@/lib/utils'
import EmptyState from '@/components/shared/EmptyState'
import { FileText } from 'lucide-react'
import ChartCard from '@/components/shared/ChartCard'

interface RecentRecordsTableProps {
  records: FinancialRecord[]
}

export default function RecentRecordsTable({ records }: RecentRecordsTableProps) {
  if (!records || records.length === 0) {
    return (
      <ChartCard
        title="Recent Transactions"
        action={
          <Link href="/records" className="text-xs text-violet-600 hover:underline">
            View all
          </Link>
        }
      >
        <div className="h-64 flex items-center justify-center">
          <EmptyState
            title="No recent transactions"
            description="Your recent financial records will appear here."
            icon={FileText}
          />
        </div>
      </ChartCard>
    )
  }

  const displayRecords = records.slice(0, 5)

  return (
    <ChartCard
      title="Recent Transactions"
      action={
        <Link href="/records" className="text-xs text-violet-600 hover:underline">
          View all
        </Link>
      }
    >
      <div>
        {displayRecords.map((record, index) => {
          const isIncome = record.type === 'income'
          return (
            <div
              key={record._id}
              className={`flex items-center gap-3 py-2.5 ${
                index === displayRecords.length - 1 ? '' : 'border-b border-zinc-50'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                  isIncome ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                }`}
              >
                {record.category?.charAt(0)?.toUpperCase() || 'C'}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-zinc-800 capitalize">{record.category}</p>
                <p className="text-xs text-zinc-400">{formatShortDate(record.date)}</p>
              </div>
              <div className={`text-sm font-semibold num ${isIncome ? 'text-emerald-600' : 'text-red-600'}`}>
                {isIncome ? '+' : '-'}
                {formatCurrency(record.amount)}
              </div>
            </div>
          )
        })}
      </div>
    </ChartCard>
  )
}
