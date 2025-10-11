import { PrismaClient } from '@prisma/client'
import { getPrivateConfig } from '@/lib/config-file'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

let prisma: PrismaClient

if (process.env.NODE_ENV === 'production') {
  prisma = new PrismaClient()
} else {
  if (!globalForPrisma.prisma) {
    try {
      const config = getPrivateConfig()
      prisma = new PrismaClient({
        datasources: {
          db: {
            url: config.DATABASE_URL,
          },
        },
        log: ['query', 'error', 'warn'],
      })
    } catch (error) {
      console.warn('Using fallback Prisma client due to config error:', error)
      prisma = new PrismaClient()
    }
    globalForPrisma.prisma = prisma
  }
  prisma = globalForPrisma.prisma
}

export { prisma }

/**
 * Database error handler that maps Prisma errors to consistent format
 */
export function handleDbError(error: unknown): { ok: false; error: string; code?: string } {
  console.error('Database error:', error)

  if (error instanceof Error) {
    // Prisma-specific errors
    if (error.message.includes('Unique constraint')) {
      return { ok: false, error: 'Resource already exists', code: 'DUPLICATE' }
    }
    if (error.message.includes('Record to update not found')) {
      return { ok: false, error: 'Resource not found', code: 'NOT_FOUND' }
    }
    if (error.message.includes('Foreign key constraint')) {
      return { ok: false, error: 'Invalid reference', code: 'FOREIGN_KEY' }
    }
    if (error.message.includes('Connection')) {
      return { ok: false, error: 'Database connection failed', code: 'CONNECTION' }
    }
    
    return { ok: false, error: error.message, code: 'UNKNOWN' }
  }

  return { ok: false, error: 'An unexpected error occurred', code: 'UNKNOWN' }
}

/**
 * Standard API response wrapper
 */
export function createResponse<T>(data: T | null, error?: string, code?: string) {
  if (error) {
    return { ok: false, error, code }
  }
  return { ok: true, data }
}

/**
 * Pagination helper
 */
export function createPagination(page: number = 1, limit: number = 10) {
  const skip = (page - 1) * limit
  return { skip, take: limit, page, limit }
}

/**
 * Standard paginated response
 */
export function createPaginatedResponse<T>(
  data: T[],
  total: number,
  page: number,
  limit: number
) {
  return {
    ok: true,
    data,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
      hasNext: page * limit < total,
      hasPrev: page > 1,
    },
  }
}
