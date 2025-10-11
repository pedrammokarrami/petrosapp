import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withOptionalAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const RegionCreateSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(1000).optional(),
  country: z.string().min(1).max(100),
  state: z.string().max(100).optional(),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  imageUrl: z.string().url().optional(),
})

const RegionQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  search: z.string().optional(),
  country: z.string().optional(),
  state: z.string().optional(),
  latitude: z.coerce.number().optional(),
  longitude: z.coerce.number().optional(),
  radius: z.coerce.number().min(1).max(1000).default(100), // km
})

// GET /api/regions - List regions
async function getRegions(req: NextRequest, user: any | null) {
  try {
    const { searchParams } = new URL(req.url)
    const query = RegionQuerySchema.parse(Object.fromEntries(searchParams))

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

    if (query.country) {
      where.country = {
        contains: query.country,
        mode: 'insensitive',
      }
    }

    if (query.state) {
      where.state = {
        contains: query.state,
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

    const [regions, total] = await Promise.all([
      prisma.region.findMany({
        where,
        skip,
        take,
        include: {
          _count: {
            select: {
              trails: true,
              trips: true,
            },
          },
        },
        orderBy: { name: 'asc' },
      }),
      prisma.region.count({ where }),
    ])

    return NextResponse.json(
      createPaginatedResponse(regions, total, query.page, query.limit)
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

// POST /api/regions - Create region (admin only)
async function createRegion(req: NextRequest, user: any | null) {
  try {
    if (!user) {
      return NextResponse.json(
        createResponse(null, 'Authentication required', 'UNAUTHORIZED'),
        { status: 401 }
      )
    }

    const body = await req.json()
    const validatedData = RegionCreateSchema.parse(body)

    const region = await prisma.region.create({
      data: validatedData,
    })

    return NextResponse.json(createResponse(region), { status: 201 })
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

export const GET = (req: NextRequest) => withOptionalAuth(req, getRegions)
export const POST = (req: NextRequest) => withOptionalAuth(req, createRegion)
