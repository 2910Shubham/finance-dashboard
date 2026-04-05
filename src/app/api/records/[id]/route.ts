import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import connectDB from '@/lib/db'
import FinancialRecord from '@/models/FinancialRecord'
import '@/models/User'
import { requireRole } from '@/lib/middleware'

const updateRecordSchema = z.object({
  amount: z.number().positive().optional(),
  type: z.enum(['income', 'expense']).optional(),
  category: z.string().min(1).optional(),
  date: z.string().optional(),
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

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } | Promise<{ id: string }> }
) {
  try {
    const { id } = await Promise.resolve(params)
    const authResult = requireRole(request, ['admin', 'analyst', 'viewer'])
    if (authResult instanceof NextResponse) return authResult

    await connectDB()

    const record = await FinancialRecord.findOne({
      _id: id,
      deletedAt: null,
    }).populate('createdBy', 'name email role')

    if (!record) {
      return NextResponse.json(
        { success: false, message: 'Record not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: {
        record: {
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
        },
      },
    })
  } catch (error) {
    console.error('Get record error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } | Promise<{ id: string }> }
) {
  try {
    const { id } = await Promise.resolve(params)
    const authResult = requireRole(request, ['admin'])
    if (authResult instanceof NextResponse) return authResult

    await connectDB()

    const body = await request.json()
    const validatedData = updateRecordSchema.parse(body)

    // Build allowedUpdates
    const allowedUpdates: any = {}
    if (validatedData.amount !== undefined) allowedUpdates.amount = validatedData.amount
    if (validatedData.type !== undefined) allowedUpdates.type = validatedData.type
    if (validatedData.category !== undefined) allowedUpdates.category = validatedData.category
    if (validatedData.date !== undefined) allowedUpdates.date = new Date(validatedData.date)
    if (validatedData.notes !== undefined) allowedUpdates.notes = validatedData.notes

    const updatedRecord = await FinancialRecord.findOneAndUpdate(
      { _id: id, deletedAt: null },
      allowedUpdates,
      { new: true, runValidators: true }
    ).populate('createdBy', 'name email role')

    if (!updatedRecord) {
      return NextResponse.json(
        { success: false, message: 'Record not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Record updated successfully',
      data: {
        record: {
          _id: updatedRecord._id.toString(),
          amount: updatedRecord.amount,
          type: updatedRecord.type,
          category: updatedRecord.category,
          date: updatedRecord.date.toISOString(),
          notes: updatedRecord.notes,
          createdBy: {
            _id: updatedRecord.createdBy._id.toString(),
            name: updatedRecord.createdBy.name,
            email: updatedRecord.createdBy.email,
          },
          deletedAt: updatedRecord.deletedAt?.toISOString() || null,
          createdAt: updatedRecord.createdAt.toISOString(),
          updatedAt: updatedRecord.updatedAt.toISOString(),
        },
      },
    })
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

    console.error('Update record error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } | Promise<{ id: string }> }
) {
  try {
    const { id } = await Promise.resolve(params)
    const authResult = requireRole(request, ['admin'])
    if (authResult instanceof NextResponse) return authResult

    await connectDB()

    const deletedAt = new Date()
    const updatedRecord = await FinancialRecord.findOneAndUpdate(
      { _id: id, deletedAt: null },
      { deletedAt },
      { new: true }
    )

    if (!updatedRecord) {
      return NextResponse.json(
        { success: false, message: 'Record not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Record deleted successfully',
      data: {
        id: updatedRecord._id.toString(),
        deletedAt: deletedAt.toISOString(),
      },
    })
  } catch (error) {
    console.error('Delete record error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

