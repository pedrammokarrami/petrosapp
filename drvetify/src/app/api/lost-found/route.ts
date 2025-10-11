import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withOptionalAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const LostFoundCreateSchema = z.object({
  type: z.enum(['Lost', 'Found']),
  petName: z.string().min(1).max(100),
  species: z.enum(['Dog', 'Cat', 'Bird', 'Fish', 'Reptile', 'Other']),
  breed: z.string().max(100).optional(),
  color: z.string().max(100).optional(),
  size: z.enum(['Small', 'Medium', 'Large']).optional(),
  description: z.string().max(1000),
  location: z.string().min(1).max(200),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  contactPhone: z.string().min(1).max(20),
  contactEmail: z.string().email().optional(),
  images: z.array(z.string().url()).optional(),
  reward: z.number().min(0).optional(),
  isResolved: z.boolean().default(false),
})

const LostFoundQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  type: z.enum(['Lost', 'Found']).optional(),
  species: z.string().optional(),
  location: z.string().optional(),
  latitude: z.coerce.number().optional(),
  longitude: z.coerce.number().optional(),
  radius: z.coerce.number().min(1).max(100).default(10), // km
})

// GET /api/lost-found - Search lost/found pets
async function getLostFound(req: NextRequest, user: any | null) {
  try {
    const { searchParams } = new URL(req.url)
    const query = LostFoundQuerySchema.parse(Object.fromEntries(searchParams))

    const { skip, take } = createPagination(query.page, query.limit)

    const where: any = {
      isActive: true,
      isResolved: false,
    }

    if (query.type) {
      where.type = query.type
    }

    if (query.species) {
      where.species = query.species
    }

    if (query.location) {
      where.location = {
        contains: query.location,
        mode: 'insensitive',
      }
    }

    // Location-based filtering (simplified - in production use PostGIS)
    if (query.latitude && query.longitude) {
      where.latitude = {
        gte: query.latitude - (query.radius / 111),
        lte: query.latitude + (query.radius / 111),
      }
      where.longitude = {
        gte: query.longitude - (query.radius / (111 * Math.cos(query.latitude * Math.PI / 180))),
        lte: query.longitude + (query.radius / (111 * Math.cos(query.latitude * Math.PI / 180))),
      }
    }

    const [posts, total] = await Promise.all([
      prisma.lostFound.findMany({
        where,
        skip,
        take,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              image: true,
            },
          },
          _count: {
            select: {
              comments: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.lostFound.count({ where }),
    ])

    return NextResponse.json(
      createPaginatedResponse(posts, total, query.page, query.limit)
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

// POST /api/lost-found - Create lost/found post
async function createLostFound(req: NextRequest, user: any | null) {
  try {
    if (!user) {
      return NextResponse.json(
        createResponse(null, 'Authentication required', 'UNAUTHORIZED'),
        { status: 401 }
      )
    }

    const body = await req.json()
    const validatedData = LostFoundCreateSchema.parse(body)

    const post = await prisma.lostFound.create({
      data: {
        ...validatedData,
        userId: user.sub,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    })

    return NextResponse.json(createResponse(post), { status: 201 })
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

export const GET = (req: NextRequest) => withOptionalAuth(req, getLostFound)
export const POST = (req: NextRequest) => withOptionalAuth(req, createLostFound)
