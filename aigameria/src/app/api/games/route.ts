import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withOptionalAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const GameCreateSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(1000).optional(),
  platforms: z.array(z.string()).min(1),
  genres: z.array(z.string()).min(1),
  releaseDate: z.string().datetime().optional(),
  imageUrl: z.string().url().optional(),
})

const GameQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  search: z.string().optional(),
  platform: z.string().optional(),
  genre: z.string().optional(),
})

// GET /api/games - List games with filtering
async function getGames(req: NextRequest, user: any | null) {
  try {
    const { searchParams } = new URL(req.url)
    const query = GameQuerySchema.parse(Object.fromEntries(searchParams))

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

    if (query.platform) {
      where.platforms = {
        has: query.platform,
      }
    }

    if (query.genre) {
      where.genres = {
        has: query.genre,
      }
    }

    const [games, total] = await Promise.all([
      prisma.game.findMany({
        where,
        skip,
        take,
        orderBy: { name: 'asc' },
      }),
      prisma.game.count({ where }),
    ])

    return NextResponse.json(
      createPaginatedResponse(games, total, query.page, query.limit)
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

// POST /api/games - Create new game (admin only)
async function createGame(req: NextRequest, user: any | null) {
  try {
    if (!user) {
      return NextResponse.json(
        createResponse(null, 'Authentication required', 'UNAUTHORIZED'),
        { status: 401 }
      )
    }

    const body = await req.json()
    const validatedData = GameCreateSchema.parse(body)

    const game = await prisma.game.create({
      data: {
        ...validatedData,
        releaseDate: validatedData.releaseDate ? new Date(validatedData.releaseDate) : undefined,
      },
    })

    return NextResponse.json(createResponse(game), { status: 201 })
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

export const GET = (req: NextRequest) => withOptionalAuth(req, getGames)
export const POST = (req: NextRequest) => withOptionalAuth(req, createGame)
