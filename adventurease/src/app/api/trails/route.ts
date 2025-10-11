import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withOptionalAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const TrailCreateSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  regionId: z.string().min(1),
  difficulty: z.enum(['Easy', 'Moderate', 'Hard', 'Expert']),
  length: z.number().min(0.1).max(1000), // km
  elevationGain: z.number().min(0).max(10000).optional(), // meters
  estimatedTime: z.number().min(1).max(24).optional(), // hours
  trailType: z.enum(['Hiking', 'Cycling', 'Running', 'Multi-use']),
  surfaceType: z.enum(['Dirt', 'Gravel', 'Paved', 'Rocky', 'Mixed']).optional(),
  features: z.array(z.string()).optional(),
  startLatitude: z.number().min(-90).max(90),
  startLongitude: z.number().min(-180).max(180),
  endLatitude: z.number().min(-90).max(90).optional(),
  endLongitude: z.number().min(-180).max(180).optional(),
  images: z.array(z.string().url()).optional(),
  isLoop: z.boolean().default(false),
  isActive: z.boolean().default(true),
})

const TrailQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  search: z.string().optional(),
  regionId: z.string().optional(),
  difficulty: z.string().optional(),
  trailType: z.string().optional(),
  minLength: z.coerce.number().min(0).optional(),
  maxLength: z.coerce.number().min(0).optional(),
  latitude: z.coerce.number().optional(),
  longitude: z.coerce.number().optional(),
  radius: z.coerce.number().min(1).max(100).default(50), // km
})

// GET /api/trails - List trails
async function getTrails(req: NextRequest, user: any | null) {
  try {
    const { searchParams } = new URL(req.url)
    const query = TrailQuerySchema.parse(Object.fromEntries(searchParams))

    const { skip, take } = createPagination(query.page, query.limit)

    const where: any = {
      isActive: true,
    }

    if (query.search) {
      where.name = {
        contains: query.search,
        mode: 'insensitive',
      }
    }

    if (query.regionId) {
      where.regionId = query.regionId
    }

    if (query.difficulty) {
      where.difficulty = query.difficulty
    }

    if (query.trailType) {
      where.trailType = query.trailType
    }

    if (query.minLength !== undefined || query.maxLength !== undefined) {
      where.length = {}
      if (query.minLength !== undefined) {
        where.length.gte = query.minLength
      }
      if (query.maxLength !== undefined) {
        where.length.lte = query.maxLength
      }
    }

    // Location-based filtering (simplified - in production use PostGIS)
    if (query.latitude && query.longitude) {
      where.startLatitude = {
        gte: query.latitude - (query.radius / 111),
        lte: query.latitude + (query.radius / 111),
      }
      where.startLongitude = {
        gte: query.longitude - (query.radius / (111 * Math.cos(query.latitude * Math.PI / 180))),
        lte: query.longitude + (query.radius / (111 * Math.cos(query.latitude * Math.PI / 180))),
      }
    }

    const [trails, total] = await Promise.all([
      prisma.trail.findMany({
        where,
        skip,
        take,
        include: {
          region: {
            select: {
              id: true,
              name: true,
              country: true,
              state: true,
            },
          },
          _count: {
            select: {
              trips: true,
              comments: true,
            },
          },
        },
        orderBy: { name: 'asc' },
      }),
      prisma.trail.count({ where }),
    ])

    return NextResponse.json(
      createPaginatedResponse(trails, total, query.page, query.limit)
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        createResponse(null, 'Invalid query parameters', 'VALIDATION_ERROR'),
        { status: 400 }
      )
    }

    const dbError = handleDbError(error)
    return NextResponse.json(dbError, { status: 500 })
  }
}

// POST /api/trails - Create trail
async function createTrail(req: NextRequest, user: any | null) {
  try {
    if (!user) {
      return NextResponse.json(
        createResponse(null, 'Authentication required', 'UNAUTHORIZED'),
        { status: 401 }
      )
    }

    const body = await req.json()
    const validatedData = TrailCreateSchema.parse(body)

    // Verify region exists
    const region = await prisma.region.findUnique({
      where: { id: validatedData.regionId },
    })

    if (!region) {
      return NextResponse.json(
        createResponse(null, 'Region not found', 'NOT_FOUND'),
        { status: 404 }
      )
    }

    const trail = await prisma.trail.create({
      data: validatedData,
      include: {
        region: {
          select: {
            id: true,
            name: true,
            country: true,
            state: true,
          },
        },
      },
    })

    return NextResponse.json(createResponse(trail), { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        createResponse(null, 'Invalid input data', 'VALIDATION_ERROR'),
        { status: 400 }
      )
    }

    const dbError = handleDbError(error)
    return NextResponse.json(dbError, { status: 500 })
  }
}

export const GET = (req: NextRequest) => withOptionalAuth(req, getTrails)
export const POST = (req: NextRequest) => withOptionalAuth(req, createTrail)
