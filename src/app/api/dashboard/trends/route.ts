import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import FinancialRecord from '@/models/FinancialRecord'
import { requireRole } from '@/lib/middleware'

function buildMonthMap(months: number): Array<{
  month: string
  label: string
  income: number
  expense: number
  net: number
  incomeCount: number
  expenseCount: number
}> {
  const now = new Date()
  const map = []

  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    const label = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })

    map.push({
      month: monthKey,
      label,
      income: 0,
      expense: 0,
      net: 0,
      incomeCount: 0,
      expenseCount: 0,
    })
  }

  return map
}

export async function GET(request: NextRequest) {
  try {
    const authResult = requireRole(request, ['admin', 'analyst'])
    if (authResult instanceof NextResponse) return authResult

    await connectDB()

    const { searchParams } = new URL(request.url)
    const months = Math.min(24, Math.max(1, parseInt(searchParams.get('months') || '6')))

    // Calculate since date: first day of month N months ago
    const now = new Date()
    const since = new Date(now.getFullYear(), now.getMonth() - months + 1, 1)

    const trends = await FinancialRecord.aggregate([
      {
        $match: {
          deletedAt: null,
          date: { $gte: since },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' },
            type: '$type',
          },
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      {
        $group: {
          _id: {
            year: '$_id.year',
            month: '$_id.month',
          },
          breakdown: {
            $push: {
              type: '$_id.type',
              total: '$total',
              count: '$count',
            },
          },
        },
      },
      {
        $project: {
          month: {
            $concat: [
              { $toString: '$_id.year' },
              '-',
              {
                $cond: {
                  if: { $lt: ['$_id.month', 10] },
                  then: { $concat: ['0', { $toString: '$_id.month' }] },
                  else: { $toString: '$_id.month' },
                },
              },
            ],
          },
          breakdown: 1,
          _id: 0,
        },
      },
      { $sort: { month: 1 } },
    ])

    // Build month map
    const monthMap = buildMonthMap(months)

    // Merge results
    trends.forEach((trend) => {
      const monthData = monthMap.find((m) => m.month === trend.month)
      if (monthData) {
        trend.breakdown.forEach((item: any) => {
          if (item.type === 'income') {
            monthData.income = item.total
            monthData.incomeCount = item.count
          } else if (item.type === 'expense') {
            monthData.expense = item.total
            monthData.expenseCount = item.count
          }
        })
        monthData.net = monthData.income - monthData.expense
      }
    })

    return NextResponse.json({
      success: true,
      data: monthMap,
    })
  } catch (error) {
    console.error('Get dashboard trends error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}