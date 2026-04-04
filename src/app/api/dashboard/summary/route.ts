import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import FinancialRecord from '@/models/FinancialRecord'
import { requireRole } from '@/lib/middleware'

export async function GET(request: NextRequest) {
  try {
    const authResult = requireRole(request, ['admin', 'analyst', 'viewer'])
    if (authResult instanceof NextResponse) return authResult

    await connectDB()

    const summary = await FinancialRecord.aggregate([
      { $match: { deletedAt: null } },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
    ])

    // Pre-fill income and expense to 0
    let totalIncome = 0
    let totalExpenses = 0
    let recordCount = 0

    summary.forEach((item) => {
      if (item._id === 'income') {
        totalIncome = item.total
      } else if (item._id === 'expense') {
        totalExpenses = item.total
      }
      recordCount += item.count
    })

    const netBalance = totalIncome - totalExpenses

    return NextResponse.json({
      success: true,
      data: {
        totalIncome,
        totalExpenses,
        netBalance,
        recordCount,
      },
    })
  } catch (error) {
    console.error('Get dashboard summary error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}