'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts'
import { MonthlyTrend } from '@/types'
import { formatCurrency } from '@/lib/utils'
import EmptyState from '@/components/shared/EmptyState'
import { BarChart3 } from 'lucide-react'
import ChartCard from '@/components/shared/ChartCard'

interface NetBalanceChartProps {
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
    const net = payload[0].value
    return (
      <div className="bg-zinc-900 text-white text-xs rounded-xl px-3 py-2 shadow-xl">
        <p className="font-semibold mb-1">{label}</p>
        <p className={net >= 0 ? 'text-emerald-300' : 'text-rose-300'}>
          Net: <span className="num">{formatCurrency(net)}</span>
        </p>
      </div>
    )
  }
  return null
}

export default function NetBalanceChart({ data }: NetBalanceChartProps) {
  const chartData = (data || []).map((entry) => ({
    ...entry,
    positive: entry.net >= 0 ? entry.net : 0,
    negative: entry.net < 0 ? entry.net : 0,
  }))

  return (
    <ChartCard title="Net Balance" subtitle="Monthly net position">
      {!data || data.length === 0 ? (
        <div className="h-[220px] flex items-center justify-center">
          <EmptyState
            title="No data available"
            description="Add some financial records to see net balance trends."
            icon={BarChart3}
          />
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData}>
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
            <ReferenceLine y={0} stroke="#e4e4e7" strokeWidth={1} />
            <Bar dataKey="positive" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="negative" fill="#f43f5e" radius={[0, 0, 4, 4]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </ChartCard>
  )
}
