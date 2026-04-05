import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import connectDB from '@/lib/db'
import FinancialRecord from '@/models/FinancialRecord'
import '@/models/User'
import { requireRole } from '@/lib/middleware'
import { RecordsResponse } from '@/types'

const createRecordSchema = z.object({
  amount: z.number().positive(),
  type: z.enum(['income', 'expense']),
  category: z.string().min(1),
  date: z.string(),
  notes: z.string().max(500).optional(),
})

const isErrorWithName = (error: unknown): error is { name: string } => {
  return (
    typeof error === 'object' &&
    error !== null &&
    'name' in error &&
    typeof (error as { name?: unknown }).name === 'string'
  )
}

export async function GET(request: NextRequest) {
  try {
    const authResult = requireRole(request, ['admin', 'analyst', 'viewer'])
    if (authResult instanceof NextResponse) return authResult

    await connectDB()

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const category = searchParams.get('category')
    const from = searchParams.get('from')
    const to = searchParams.get('to')
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'))
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '10')))

    // Build filter
    const filter: any = { deletedAt: null }
    if (type && ['income', 'expense'].includes(type)) {
      filter.type = type
    }
    if (category) {
      filter.category = new RegExp(category, 'i')
    }
    if (from || to) {
      filter.date = {}
      if (from) {
        filter.date.$gte = new Date(from)
      }
      if (to) {
        const toDate = new Date(to)
        toDate.setHours(23, 59, 59, 999)
        filter.date.$lte = toDate
      }
    }

    const skip = (page - 1) * limit

    const [records, total] = await Promise.all([
      FinancialRecord.find(filter)
        .populate('createdBy', 'name email role')
        .sort({ date: -1 })
        .skip(skip)
        .limit(limit),
      FinancialRecord.countDocuments(filter),
    ])

    const totalPages = Math.ceil(total / limit)
    const pagination = {
      total,
      page,
      limit,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    }

    const response: RecordsResponse = {
      success: true,
      records: records.map((record) => ({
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
      })),
      pagination,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Get records error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const authResult = requireRole(request, ['admin'])
    if (authResult instanceof NextResponse) return authResult
    const { user } = authResult

    await connectDB()

    const body = await request.json()
    const validatedData = createRecordSchema.parse(body)

    const record = await FinancialRecord.create({
      ...validatedData,
      date: new Date(validatedData.date),
      createdBy: user.id,
    })

    const populatedRecord = await FinancialRecord.findById(record._id).populate(
      'createdBy',
      'name email role'
    )

    return NextResponse.json(
      {
        success: true,
        message: 'Record created successfully',
        data: {
          record: {
            _id: populatedRecord._id.toString(),
            amount: populatedRecord.amount,
            type: populatedRecord.type,
            category: populatedRecord.category,
            date: populatedRecord.date.toISOString(),
            notes: populatedRecord.notes,
            createdBy: {
              _id: populatedRecord.createdBy._id.toString(),
              name: populatedRecord.createdBy.name,
              email: populatedRecord.createdBy.email,
            },
            deletedAt: populatedRecord.deletedAt?.toISOString() || null,
            createdAt: populatedRecord.createdAt.toISOString(),
            updatedAt: populatedRecord.updatedAt.toISOString(),
          },
        },
      },
      { status: 201 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          errors: error.issues.map((err) => ({
            field: err.path.join('.'),
            message: err.message,
            value: err.code,
          })),
        },
        { status: 400 }
      )
    }

    if (isErrorWithName(error) && error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, message: 'Validation failed' },
        { status: 400 }
      )
    }

    console.error('Create record error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

