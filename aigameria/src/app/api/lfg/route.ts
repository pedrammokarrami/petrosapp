import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withOptionalAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const LfgPostCreateSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().max(1000).optional(),
  gameId: z.string().min(1),
  platform: z.string().min(1),
  timeWindow: z.enum(['Morning', 'Afternoon', 'Evening', 'Night', 'Flexible']),
  microphone: z.boolean().default(false),
  skillLevel: z.enum(['Any', 'Beginner', 'Intermediate', 'Advanced']),
  maxPlayers: z.number().min(2).max(20).default(4),
})

const LfgQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  gameId: z.string().optional(),
  platform: z.string().optional(),
  skillLevel: z.string().optional(),
  timeWindow: z.string().optional(),
})

// GET /api/lfg - List LFG posts
async function getLfgPosts(req: NextRequest, user: any | null) {
  try {
    const { searchParams } = new URL(req.url)
    const query = LfgQuerySchema.parse(Object.fromEntries(searchParams))

    const { skip, take } = createPagination(query.page, query.limit)

    const where: any = {
      isActive: true,
    }

    if (query.gameId) {
      where.gameId = query.gameId
    }

    if (query.platform) {
      where.platform = query.platform
    }

    if (query.skillLevel && query.skillLevel !== 'Any') {
      where.skillLevel = query.skillLevel
    }

    if (query.timeWindow) {
      where.timeWindow = query.timeWindow
    }

    const [posts, total] = await Promise.all([
      prisma.lfgPost.findMany({
        where,
        skip,
        take,
        include: {
          game: true,
          user: {
            select: {
              id: true,
              name: true,
              image: true,
              profile: true,
            },
          },
          joins: {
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
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.lfgPost.count({ where }),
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

// POST /api/lfg - Create LFG post
async function createLfgPost(req: NextRequest, user: any | null) {
  try {
    if (!user) {
      return NextResponse.json(
        createResponse(null, 'Authentication required', 'UNAUTHORIZED'),
        { status: 401 }
      )
    }

    const body = await req.json()
    const validatedData = LfgPostCreateSchema.parse(body)

    // Verify game exists
    const game = await prisma.game.findUnique({
      where: { id: validatedData.gameId },
    })

    if (!game) {
      return NextResponse.json(
        createResponse(null, 'Game not found', 'NOT_FOUND'),
        { status: 404 }
      )
    }

    const post = await prisma.lfgPost.create({
      data: {
        ...validatedData,
        userId: user.sub,
        currentPlayers: 1,
      },
      include: {
        game: true,
        user: {
          select: {
            id: true,
            name: true,
            image: true,
            profile: true,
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

export const GET = (req: NextRequest) => withOptionalAuth(req, getLfgPosts)
export const POST = (req: NextRequest) => withOptionalAuth(req, createLfgPost)
