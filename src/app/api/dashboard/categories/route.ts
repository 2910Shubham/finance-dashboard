import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import FinancialRecord from '@/models/FinancialRecord'
import { requireRole } from '@/lib/middleware'

export async function GET(request: NextRequest) {
  try {
    const authResult = requireRole(request, ['admin', 'analyst', 'viewer'])
    if (authResult instanceof NextResponse) return authResult

    await connectDB()

    const categories = await FinancialRecord.aggregate([
      { $match: { deletedAt: null } },
      {
        $group: {
          _id: { category: '$category', type: '$type' },
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      {
        $group: {
          _id: '$_id.category',
          breakdown: {
            $push: {
              type: '$_id.type',
              total: '$total',
              count: '$count',
            },
          },
          categoryTotal: { $sum: '$total' },
        },
      },
      {
        $project: {
          category: '$_id',
          total: '$categoryTotal',
          breakdown: 1,
          _id: 0,
        },
      },
      { $sort: { total: -1 } },
    ])

    // Shape the response
    const shapedCategories = categories.map((cat) => {
      const breakdown: any = {}
      cat.breakdown.forEach((item: any) => {
        breakdown[item.type] = { total: item.total, count: item.count }
      })
      return {
        category: cat.category,
        total: cat.total,
        breakdown,
      }
    })

    return NextResponse.json({
      success: true,
      data: shapedCategories,
    })
  } catch (error) {
    console.error('Get dashboard categories error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}