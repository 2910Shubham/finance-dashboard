import { NextRequest, NextResponse } from 'next/server'
import { verifyToken, getTokenFromRequest } from './auth'
import { AuthToken } from '@/types'

export function requireAuth(request: NextRequest): { user: AuthToken } | NextResponse {
  const token = getTokenFromRequest(request)
  if (!token) {
    return NextResponse.json({ success: false, message: 'Authentication required' }, { status: 401 })
  }

  const user = verifyToken(token)
  if (!user) {
    return NextResponse.json({ success: false, message: 'Invalid or expired token' }, { status: 401 })
  }

  return { user }
}

export function requireRole(request: NextRequest, allowedRoles: string[]): { user: AuthToken } | NextResponse {
  const authResult = requireAuth(request)
  if (authResult instanceof NextResponse) {
    return authResult
  }

  const { user } = authResult
  if (!allowedRoles.includes(user.role)) {
    return NextResponse.json({ success: false, message: 'Insufficient permissions' }, { status: 403 })
  }

  return { user }
}