'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { CategoryTotal } from '@/types'
import { formatCurrency } from '@/lib/utils'
import EmptyState from '@/components/shared/EmptyState'
import { PieChart as PieChartIcon } from 'lucide-react'
import ChartCard from '@/components/shared/ChartCard'

interface CategoryBreakdownChartProps {
  data: CategoryTotal[]
}

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#f43f5e', '#3b82f6', '#8b5cf6']

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const item = payload[0].payload
    return (
      <div className="bg-zinc-900 text-white text-xs rounded-xl px-3 py-2 shadow-xl">
        <p className="font-semibold mb-1 capitalize">{item.category}</p>
        <p>
          Total: <span className="num">{formatCurrency(item.total)}</span>
        </p>
      </div>
    )
  }
  return null
}

export default function CategoryBreakdownChart({ data }: CategoryBreakdownChartProps) {
  if (!data || data.length === 0) {
    return (
      <ChartCard title="Spending by Category" subtitle="Top categories this period">
        <div className="h-[280px] flex items-center justify-center">
          <EmptyState
            title="No data available"
            description="Add some financial records to see category breakdown."
            icon={PieChartIcon}
          />
        </div>
      </ChartCard>
    )
  }

  const sortedData = [...data].sort((a, b) => b.total - a.total)
  const topCategories = sortedData.slice(0, 6)
  const otherTotal = sortedData.slice(6).reduce((sum, cat) => sum + cat.total, 0)

  const chartData = [...topCategories]
  if (otherTotal > 0) {
    chartData.push({ category: 'Other', total: otherTotal, breakdown: {} })
  }

  const totalSpend = chartData.reduce((sum, item) => sum + item.total, 0)

  return (
    <ChartCard title="Spending by Category" subtitle="Top categories this period">
      <div className="relative h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="total"
              innerRadius={70}
              outerRadius={110}
              paddingAngle={2}
              label={false}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${entry.category}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-xs text-zinc-400">Total Spend</p>
          <p className="text-sm font-semibold text-zinc-900 num">
            {formatCurrency(totalSpend)}
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {chartData.map((item, index) => (
          <div key={item.category} className="flex items-center gap-2 text-xs text-zinc-600">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="flex-1 truncate capitalize">{item.category}</span>
            <span className="text-zinc-900 font-medium num">{formatCurrency(item.total)}</span>
          </div>
        ))}
      </div>
    </ChartCard>
  )
}
