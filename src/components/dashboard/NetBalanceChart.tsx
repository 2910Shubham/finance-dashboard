'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts'
import { MonthlyTrend } from '@/types'
import { formatCurrency } from '@/lib/utils'
import EmptyState from '@/components/shared/EmptyState'
import { BarChart3 } from 'lucide-react'

interface NetBalanceChartProps {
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
    const net = payload[0].value
    return (
      <div className="bg-white p-3 border rounded-lg shadow-lg">
        <p className="font-medium">{label}</p>
        <p className={`font-medium ${net >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          Net: {formatCurrency(net)}
        </p>
      </div>
    )
  }
  return null
}

export default function NetBalanceChart({ data }: NetBalanceChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center">
        <EmptyState
          title="No data available"
          description="Add some financial records to see net balance trends."
          icon={BarChart3}
        />
      </div>
    )
  }

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Net Balance by Month</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" />
          <YAxis tickFormatter={formatAbbreviated} />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={0} stroke="#666" />
          <Bar dataKey="net">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.net >= 0 ? '#10b981' : '#ef4444'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}