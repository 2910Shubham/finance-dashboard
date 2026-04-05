import jwt, { type Secret, type SignOptions } from 'jsonwebtoken'
import { NextResponse, NextRequest } from 'next/server'
import { AuthToken } from '@/types'

const JWT_SECRET = (process.env.JWT_SECRET || '') as Secret
const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN || '1d') as SignOptions['expiresIn']

export function signToken(payload: { id: string; email: string; role: string }): string {
  if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined')
  }
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })
}

export function verifyToken(token: string): AuthToken | null {
  try {
    if (!JWT_SECRET) return null
    return jwt.verify(token, JWT_SECRET) as AuthToken
  } catch {
    return null
  }
}

export function setAuthCookie(response: NextResponse, token: string): void {
  response.cookies.set('auth-token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 86400, // 24 hours
  })
}

export function getTokenFromRequest(request: NextRequest): string | null {
  // First try cookies
  const cookieToken = request.cookies.get('auth-token')?.value
  if (cookieToken) return cookieToken

  // Then try Authorization header
  const authHeader = request.headers.get('authorization')
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.substring(7)
  }

  return null
}
