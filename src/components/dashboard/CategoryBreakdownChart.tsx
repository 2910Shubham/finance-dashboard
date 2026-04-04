'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { CategoryTotal } from '@/types'
import { formatCurrency } from '@/lib/utils'
import EmptyState from '@/components/shared/EmptyState'
import { PieChart as PieChartIcon } from 'lucide-react'

interface CategoryBreakdownChartProps {
  data: CategoryTotal[]
}

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1', '#d084d0']

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-white p-3 border rounded-lg shadow-lg">
        <p className="font-medium">{data.category}</p>
        <p>Total: {formatCurrency(data.total)}</p>
      </div>
    )
  }
  return null
}

export default function CategoryBreakdownChart({ data }: CategoryBreakdownChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="h-80 flex items-center justify-center">
        <EmptyState
          title="No data available"
          description="Add some financial records to see category breakdown."
          icon={PieChartIcon}
        />
      </div>
    )
  }

  // Sort and take top 6
  const sortedData = [...data].sort((a, b) => b.total - a.total)
  const topCategories = sortedData.slice(0, 6)
  const otherTotal = sortedData.slice(6).reduce((sum, cat) => sum + cat.total, 0)

  const chartData = [...topCategories]
  if (otherTotal > 0) {
    chartData.push({ category: 'Other', total: otherTotal, breakdown: {} })
  }

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Spending by Category</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="total"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-wrap justify-center gap-4 mt-4">
        {chartData.map((item, index) => (
          <div key={item.category} className="flex items-center">
            <div
              className="w-3 h-3 rounded-full mr-2"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="text-sm text-gray-600">
              {item.category}: {formatCurrency(item.total)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}