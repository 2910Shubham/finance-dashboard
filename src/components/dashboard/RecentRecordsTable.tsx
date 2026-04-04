'use client'

import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { FinancialRecord } from '@/types'
import { formatShortDate, formatCurrency } from '@/lib/utils'
import EmptyState from '@/components/shared/EmptyState'
import { FileText } from 'lucide-react'

interface RecentRecordsTableProps {
  records: FinancialRecord[]
}

export default function RecentRecordsTable({ records }: RecentRecordsTableProps) {
  if (!records || records.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center">
        <EmptyState
          title="No recent transactions"
          description="Your recent financial records will appear here."
          icon={FileText}
        />
      </div>
    )
  }

  const displayRecords = records.slice(0, 5)

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Recent Transactions</h3>
        <Link
          href="/records"
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          View all
        </Link>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {displayRecords.map((record) => (
            <TableRow key={record._id}>
              <TableCell>{formatShortDate(record.date)}</TableCell>
              <TableCell className="capitalize">{record.category}</TableCell>
              <TableCell>
                <Badge
                  variant={record.type === 'income' ? 'default' : 'destructive'}
                  className={record.type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
                >
                  {record.type}
                </Badge>
              </TableCell>
              <TableCell className={`text-right font-medium ${record.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                {record.type === 'income' ? '+' : '-'}{formatCurrency(record.amount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}