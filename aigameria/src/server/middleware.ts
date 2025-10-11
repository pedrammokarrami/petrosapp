import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'
import { getPrivateConfig } from '@/lib/config-file'

// Simple in-memory rate limiting (use Redis in production)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>()

/**
 * Rate limiting middleware
 */
export async function rateLimit(req: NextRequest): Promise<NextResponse | null> {
  const config = getPrivateConfig()
  const limit = config.RATE_LIMIT_RPM
  const windowMs = 60 * 1000 // 1 minute

  const ip = req.ip || req.headers.get('x-forwarded-for') || 'unknown'
  const now = Date.now()
  const resetTime = now + windowMs

  const current = rateLimitMap.get(ip)

  if (!current) {
    rateLimitMap.set(ip, { count: 1, resetTime })
  } else if (now > current.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime })
  } else if (current.count >= limit) {
    return NextResponse.json(
      { ok: false, error: 'Rate limit exceeded', code: 'RATE_LIMIT' },
      { 
        status: 429,
        headers: {
          'Retry-After': Math.ceil((current.resetTime - now) / 1000).toString(),
        },
      }
    )
  } else {
    rateLimitMap.set(ip, { count: current.count + 1, resetTime })
  }

  return null
}

/**
 * Authentication middleware
 */
export async function requireAuth(req: NextRequest): Promise<{ user: any } | NextResponse> {
  const token = await getToken({ req })
  
  if (!token || !token.sub) {
    return NextResponse.json(
      { ok: false, error: 'Authentication required', code: 'UNAUTHORIZED' },
      { status: 401 }
    )
  }

  return { user: token }
}

/**
 * Optional authentication middleware
 */
export async function optionalAuth(req: NextRequest): Promise<{ user: any | null }> {
  const token = await getToken({ req })
  return { user: token || null }
}

/**
 * Admin authentication middleware
 */
export async function requireAdmin(req: NextRequest): Promise<{ user: any } | NextResponse> {
  const authResult = await requireAuth(req)
  
  if (authResult instanceof NextResponse) {
    return authResult
  }

  // Add admin role check here when user roles are implemented
  // For now, all authenticated users are considered admins
  return authResult
}

/**
 * Combined middleware for protected routes
 */
export async function withAuth(req: NextRequest, handler: (req: NextRequest, user: any) => Promise<NextResponse>) {
  // Apply rate limiting
  const rateLimitResponse = await rateLimit(req)
  if (rateLimitResponse) {
    return rateLimitResponse
  }

  // Apply authentication
  const authResult = await requireAuth(req)
  if (authResult instanceof NextResponse) {
    return authResult
  }

  // Call the handler with authenticated user
  return handler(req, authResult.user)
}

/**
 * Combined middleware for public routes (with optional auth)
 */
export async function withOptionalAuth(req: NextRequest, handler: (req: NextRequest, user: any | null) => Promise<NextResponse>) {
  // Apply rate limiting
  const rateLimitResponse = await rateLimit(req)
  if (rateLimitResponse) {
    return rateLimitResponse
  }

  // Apply optional authentication
  const { user } = await optionalAuth(req)

  // Call the handler with optional user
  return handler(req, user)
}
