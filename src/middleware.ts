import { NextResponse, NextRequest } from 'next/server'
import { getTokenFromRequest } from '@/lib/auth'

type DecodedToken = {
  id?: string
  email?: string
  role?: string
  exp?: number
  iat?: number
}

function decodeToken(token: string): DecodedToken | null {
  const parts = token.split('.')
  if (parts.length !== 3) return null

  try {
    const payload = parts[1]
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/')
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=')
    const json = atob(padded)
    const data = JSON.parse(json)
    return typeof data === 'object' && data !== null ? (data as DecodedToken) : null
  } catch {
    return null
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const token = getTokenFromRequest(request)
  const user = token ? decodeToken(token) : null
  const isAuthenticated = Boolean(user?.id && user?.email)

  // Protected routes
  const protectedRoutes = ['/dashboard', '/records', '/users']
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route))

  if (isProtectedRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Auth routes - redirect to dashboard if already logged in
  const authRoutes = ['/login', '/register']
  const isAuthRoute = authRoutes.some((route) => pathname === route)

  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Users route - admin only
  if (pathname.startsWith('/users') && isAuthenticated && user?.role !== 'admin') {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
