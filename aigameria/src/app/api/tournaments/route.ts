import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withOptionalAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const TournamentCreateSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(1000).optional(),
  gameId: z.string().min(1),
  platform: z.string().min(1),
  maxParticipants: z.number().min(2).max(1000).default(16),
  entryFee: z.number().min(0).default(0),
  prizePool: z.number().min(0).default(0),
  startDate: z.string().datetime(),
  endDate: z.string().datetime().optional(),
  rules: z.string().max(2000).optional(),
})

const TournamentQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  gameId: z.string().optional(),
  platform: z.string().optional(),
  status: z.enum(['upcoming', 'ongoing', 'completed', 'cancelled']).optional(),
})

// GET /api/tournaments - List tournaments
async function getTournaments(req: NextRequest, user: any | null) {
  try {
    const { searchParams } = new URL(req.url)
    const query = TournamentQuerySchema.parse(Object.fromEntries(searchParams))

    const { skip, take } = createPagination(query.page, query.limit)

    const where: any = {}

    if (query.gameId) {
      where.gameId = query.gameId
    }

    if (query.platform) {
      where.platform = query.platform
    }

    if (query.status) {
      where.status = query.status
    }

    const [tournaments, total] = await Promise.all([
      prisma.tournament.findMany({
        where,
        skip,
        take,
        include: {
          game: true,
          creator: {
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
            },
          },
        },
        orderBy: { startDate: 'asc' },
      }),
      prisma.tournament.count({ where }),
    ])

    return NextResponse.json(
      createPaginatedResponse(tournaments, total, query.page, query.limit)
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

// POST /api/tournaments - Create tournament
async function createTournament(req: NextRequest, user: any | null) {
  try {
    if (!user) {
      return NextResponse.json(
        createResponse(null, 'Authentication required', 'UNAUTHORIZED'),
        { status: 401 }
      )
    }

    const body = await req.json()
    const validatedData = TournamentCreateSchema.parse(body)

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

    const tournament = await prisma.tournament.create({
      data: {
        ...validatedData,
        creatorId: user.sub,
        startDate: new Date(validatedData.startDate),
        endDate: validatedData.endDate ? new Date(validatedData.endDate) : undefined,
      },
      include: {
        game: true,
        creator: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    })

    return NextResponse.json(createResponse(tournament), { status: 201 })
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

export const GET = (req: NextRequest) => withOptionalAuth(req, getTournaments)
export const POST = (req: NextRequest) => withOptionalAuth(req, createTournament)
