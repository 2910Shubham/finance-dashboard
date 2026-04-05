import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import connectDB from '@/lib/db'
import User from '@/models/User'
import { requireRole } from '@/lib/middleware'

const updateRoleSchema = z.object({
  role: z.enum(['admin', 'analyst', 'viewer']),
})

const isErrorWithName = (error: unknown): error is { name: string } => {
  return (
    typeof error === 'object' &&
    error !== null &&
    'name' in error &&
    typeof (error as { name?: unknown }).name === 'string'
  )
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } | Promise<{ id: string }> }
) {
  try {
    const { id } = await Promise.resolve(params)
    const authResult = requireRole(request, ['admin'])
    if (authResult instanceof NextResponse) return authResult
    const { user } = authResult

    // Block self-modification
    if (user.id === id) {
      return NextResponse.json(
        { success: false, message: 'Cannot modify your own role' },
        { status: 400 }
      )
    }

    await connectDB()

    const body = await request.json()
    const { role } = updateRoleSchema.parse(body)

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { role },
      { returnDocument: 'after', runValidators: true }
    )

    if (!updatedUser) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'User role updated successfully',
      data: {
        user: {
          _id: updatedUser._id,
          name: updatedUser.name,
          email: updatedUser.email,
          role: updatedUser.role,
          isActive: updatedUser.isActive,
          createdAt: updatedUser.createdAt,
          updatedAt: updatedUser.updatedAt,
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
        { success: false, message: 'Invalid role value' },
        { status: 400 }
      )
    }

    console.error('Update user role error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

