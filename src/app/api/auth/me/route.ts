import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import User from '@/models/User'
import { requireAuth } from '@/lib/middleware'

export async function GET(request: NextRequest) {
  try {
    const authResult = requireAuth(request)
    if (authResult instanceof NextResponse) return authResult
    const { user } = authResult

    await connectDB()

    const fullUser = await User.findById(user.id)

    if (!fullUser) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: {
        user: {
          _id: fullUser._id.toString(),
          name: fullUser.name,
          email: fullUser.email,
          role: fullUser.role,
          isActive: fullUser.isActive,
          createdAt: fullUser.createdAt.toISOString(),
          updatedAt: fullUser.updatedAt.toISOString(),
        },
      },
    })
  } catch (error) {
    console.error('Get me error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}