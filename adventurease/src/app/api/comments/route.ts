import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const CommentCreateSchema = z.object({
  trailId: z.string().min(1).optional(),
  tripId: z.string().min(1).optional(),
  content: z.string().min(1).max(2000),
  rating: z.number().min(1).max(5).optional(),
  images: z.array(z.string().url()).optional(),
}).refine(
  (data) => data.trailId || data.tripId,
  {
    message: "Either trailId or tripId must be provided",
    path: ["trailId", "tripId"],
  }
)

const CommentQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  trailId: z.string().optional(),
  tripId: z.string().optional(),
  rating: z.coerce.number().min(1).max(5).optional(),
})

// GET /api/comments - Get comments
async function getComments(req: NextRequest, user: any) {
  try {
    const { searchParams } = new URL(req.url)
    const query = CommentQuerySchema.parse(Object.fromEntries(searchParams))

    const { skip, take } = createPagination(query.page, query.limit)

    const where: any = {
      isActive: true,
    }

    if (query.trailId) {
      where.trailId = query.trailId
    }

    if (query.tripId) {
      where.tripId = query.tripId
    }

    if (query.rating) {
      where.rating = query.rating
    }

    const [comments, total] = await Promise.all([
      prisma.comment.findMany({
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
          trail: {
            select: {
              id: true,
              name: true,
              region: {
                select: {
                  id: true,
                  name: true,
                },
              },
            },
          },
          trip: {
            select: {
              id: true,
              title: true,
              trail: {
                select: {
                  id: true,
                  name: true,
                  region: {
                    select: {
                      id: true,
                      name: true,
                    },
                  },
                },
              },
            },
          },
          _count: {
            select: {
              likes: true,
              replies: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.comment.count({ where }),
    ])

    return NextResponse.json(
      createPaginatedResponse(comments, total, query.page, query.limit)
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

// POST /api/comments - Create comment
async function createComment(req: NextRequest, user: any) {
  try {
    const body = await req.json()
    const validatedData = CommentCreateSchema.parse(body)

    // Verify trail or trip exists
    if (validatedData.trailId) {
      const trail = await prisma.trail.findUnique({
        where: { id: validatedData.trailId },
      })

      if (!trail) {
        return NextResponse.json(
          createResponse(null, 'Trail not found', 'NOT_FOUND'),
          { status: 404 }
        )
      }
    }

    if (validatedData.tripId) {
      const trip = await prisma.trip.findUnique({
        where: { id: validatedData.tripId },
      })

      if (!trip) {
        return NextResponse.json(
          createResponse(null, 'Trip not found', 'NOT_FOUND'),
          { status: 404 }
        )
      }
    }

    const comment = await prisma.comment.create({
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
        trail: {
          select: {
            id: true,
            name: true,
            region: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        trip: {
          select: {
            id: true,
            title: true,
            trail: {
              select: {
                id: true,
                name: true,
                region: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
    })

    return NextResponse.json(createResponse(comment), { status: 201 })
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

export const GET = (req: NextRequest) => withAuth(req, getComments)
export const POST = (req: NextRequest) => withAuth(req, createComment)
