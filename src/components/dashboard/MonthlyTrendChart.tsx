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
import ChartCard from '@/components/shared/ChartCard'

interface MonthlyTrendChartProps {
  data: MonthlyTrend[]
}

function formatYAxis(value: number): string {
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(1)}L`
  }
  if (value >= 1000) {
    return `₹${(value / 1000).toFixed(0)}k`
  }
  return `₹${value}`
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const income = payload.find((p: any) => p.dataKey === 'income')?.value || 0
    const expense = payload.find((p: any) => p.dataKey === 'expense')?.value || 0
    const net = income - expense

    return (
      <div className="bg-zinc-900 text-white text-xs rounded-xl px-3 py-2 shadow-xl">
        <p className="font-semibold mb-1">{label}</p>
        <p className="text-emerald-300">
          Income: <span className="num">{formatCurrency(income)}</span>
        </p>
        <p className="text-rose-300">
          Expense: <span className="num">{formatCurrency(expense)}</span>
        </p>
        <p className={net >= 0 ? 'text-emerald-300' : 'text-rose-300'}>
          Net: <span className="num">{formatCurrency(net)}</span>
        </p>
      </div>
    )
  }
  return null
}

export default function MonthlyTrendChart({ data }: MonthlyTrendChartProps) {
  return (
    <ChartCard title="Monthly Overview" subtitle="Income vs expenses over time">
      {!data || data.length === 0 ? (
        <div className="h-[280px] flex items-center justify-center">
          <EmptyState
            title="No data available"
            description="Add some financial records to see monthly trends."
            icon={BarChart3}
          />
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: '#a1a1aa' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#a1a1aa' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={formatYAxis}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
            <Area
              type="monotone"
              dataKey="income"
              stroke="#10b981"
              fill="#10b981"
              fillOpacity={0.08}
              strokeWidth={2}
              dot={false}
              name="Income"
            />
            <Area
              type="monotone"
              dataKey="expense"
              stroke="#f43f5e"
              fill="#f43f5e"
              fillOpacity={0.08}
              strokeWidth={2}
              dot={false}
              name="Expense"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </ChartCard>
  )
}
