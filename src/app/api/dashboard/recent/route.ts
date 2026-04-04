import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import FinancialRecord from '@/models/FinancialRecord'
import '@/models/User'
import { requireRole } from '@/lib/middleware'

export async function GET(request: NextRequest) {
  try {
    const authResult = requireRole(request, ['admin', 'analyst', 'viewer'])
    if (authResult instanceof NextResponse) return authResult

    await connectDB()

    const { searchParams } = new URL(request.url)
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '5')))

    const records = await FinancialRecord.find({ deletedAt: null })
      .populate('createdBy', 'name email')
      .sort({ date: -1 })
      .limit(limit)

    const shapedRecords = records.map((record) => ({
      _id: record._id.toString(),
      amount: record.amount,
      type: record.type,
      category: record.category,
      date: record.date.toISOString(),
      notes: record.notes,
      createdBy: {
        _id: record.createdBy._id.toString(),
        name: record.createdBy.name,
        email: record.createdBy.email,
      },
      deletedAt: record.deletedAt?.toISOString() || null,
      createdAt: record.createdAt.toISOString(),
      updatedAt: record.updatedAt.toISOString(),
    }))

    return NextResponse.json({
      success: true,
      data: {
        count: shapedRecords.length,
        data: shapedRecords,
      },
    })
  } catch (error) {
    console.error('Get dashboard recent error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}
