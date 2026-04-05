import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import connectDB from '@/lib/db'
import User from '@/models/User'
import { requireRole } from '@/lib/middleware'

const updateStatusSchema = z.object({
  isActive: z.boolean(),
})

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
        { success: false, message: 'Cannot modify your own status' },
        { status: 400 }
      )
    }

    await connectDB()

    const body = await request.json()
    const { isActive } = updateStatusSchema.parse(body)

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { isActive },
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
      message: 'User status updated successfully',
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

    console.error('Update user status error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

