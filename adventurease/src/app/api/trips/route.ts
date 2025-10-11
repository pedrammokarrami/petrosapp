import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const TripCreateSchema = z.object({
  trailId: z.string().min(1),
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime().optional(),
  difficulty: z.enum(['Easy', 'Moderate', 'Hard', 'Expert']).optional(),
  groupSize: z.number().min(1).max(50).default(1),
  maxGroupSize: z.number().min(1).max(50).optional(),
  isPublic: z.boolean().default(true),
  requirements: z.array(z.string()).optional(),
  gear: z.array(z.string()).optional(),
  images: z.array(z.string().url()).optional(),
})

const TripQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  trailId: z.string().optional(),
  difficulty: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  isPublic: z.coerce.boolean().optional(),
  upcoming: z.coerce.boolean().optional(),
})

// GET /api/trips - List trips
async function getTrips(req: NextRequest, user: any) {
  try {
    const { searchParams } = new URL(req.url)
    const query = TripQuerySchema.parse(Object.fromEntries(searchParams))

    const { skip, take } = createPagination(query.page, query.limit)

    const where: any = {
      isActive: true,
    }

    if (query.trailId) {
      where.trailId = query.trailId
    }

    if (query.difficulty) {
      where.difficulty = query.difficulty
    }

    if (query.isPublic !== undefined) {
      where.isPublic = query.isPublic
    }

    if (query.startDate) {
      where.startDate = {
        gte: new Date(query.startDate),
      }
    }

    if (query.endDate) {
      where.endDate = {
        lte: new Date(query.endDate),
      }
    }

    if (query.upcoming) {
      where.startDate = {
        gte: new Date(),
      }
    }

    const [trips, total] = await Promise.all([
      prisma.trip.findMany({
        where,
        skip,
        take,
        include: {
          trail: {
            select: {
              id: true,
              name: true,
              difficulty: true,
              length: true,
              region: {
                select: {
                  id: true,
                  name: true,
                  country: true,
                },
              },
            },
          },
          user: {
            select: {
              id: true,
              name: true,
              image: true,
            },
          },
          participants: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  image: true,
                },
              },
            },
          },
          _count: {
            select: {
              participants: true,
              comments: true,
            },
          },
        },
        orderBy: { startDate: 'asc' },
      }),
      prisma.trip.count({ where }),
    ])

    return NextResponse.json(
      createPaginatedResponse(trips, total, query.page, query.limit)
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

// POST /api/trips - Create trip
async function createTrip(req: NextRequest, user: any) {
  try {
    const body = await req.json()
    const validatedData = TripCreateSchema.parse(body)

    // Verify trail exists
    const trail = await prisma.trail.findUnique({
      where: { id: validatedData.trailId },
    })

    if (!trail) {
      return NextResponse.json(
        createResponse(null, 'Trail not found', 'NOT_FOUND'),
        { status: 404 }
      )
    }

    const trip = await prisma.trip.create({
      data: {
        ...validatedData,
        userId: user.sub,
        startDate: new Date(validatedData.startDate),
        endDate: validatedData.endDate ? new Date(validatedData.endDate) : undefined,
      },
      include: {
        trail: {
          select: {
            id: true,
            name: true,
            difficulty: true,
            length: true,
            region: {
              select: {
                id: true,
                name: true,
                country: true,
              },
            },
          },
        },
        user: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    })

    // Add creator as participant
    await prisma.tripParticipant.create({
      data: {
        tripId: trip.id,
        userId: user.sub,
        status: 'confirmed',
        role: 'organizer',
      },
    })

    return NextResponse.json(createResponse(trip), { status: 201 })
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

export const GET = (req: NextRequest) => withAuth(req, getTrips)
export const POST = (req: NextRequest) => withAuth(req, createTrip)
