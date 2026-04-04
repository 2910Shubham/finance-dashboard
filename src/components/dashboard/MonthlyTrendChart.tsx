'use client'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { MonthlyTrend } from '@/types'
import { formatCurrency } from '@/lib/utils'
import EmptyState from '@/components/shared/EmptyState'
import { BarChart3 } from 'lucide-react'

interface MonthlyTrendChartProps {
  data: MonthlyTrend[]
}

function formatAbbreviated(value: number): string {
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(1)}L`
  }
  if (value >= 1000) {
    return `₹${(value / 1000).toFixed(1)}K`
  }
  return formatCurrency(value)
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const income = payload.find((p: any) => p.dataKey === 'income')?.value || 0
    const expense = payload.find((p: any) => p.dataKey === 'expense')?.value || 0
    const net = income - expense

    return (
      <div className="bg-white p-3 border rounded-lg shadow-lg">
        <p className="font-medium">{label}</p>
        <p className="text-green-600">Income: {formatCurrency(income)}</p>
        <p className="text-red-600">Expense: {formatCurrency(expense)}</p>
        <p className={`font-medium ${net >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
          Net: {formatCurrency(net)}
        </p>
      </div>
    )
  }
  return null
}

export default function MonthlyTrendChart({ data }: MonthlyTrendChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="h-80 flex items-center justify-center">
        <EmptyState
          title="No data available"
          description="Add some financial records to see monthly trends."
          icon={BarChart3}
        />
      </div>
    )
  }

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Monthly Overview</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" />
          <YAxis tickFormatter={formatAbbreviated} />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Area
            type="monotone"
            dataKey="income"
            stackId="1"
            stroke="#10b981"
            fill="#10b981"
            fillOpacity={0.6}
            name="Income"
          />
          <Area
            type="monotone"
            dataKey="expense"
            stackId="1"
            stroke="#ef4444"
            fill="#ef4444"
            fillOpacity={0.6}
            name="Expense"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}