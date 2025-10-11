import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withOptionalAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const ChatRoomCreateSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  type: z.enum(['public', 'private', 'tournament']).default('public'),
  gameId: z.string().optional(),
  tournamentId: z.string().optional(),
  maxUsers: z.number().min(2).max(1000).optional(),
})

const ChatRoomQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  type: z.enum(['public', 'private', 'tournament']).optional(),
  gameId: z.string().optional(),
})

// GET /api/chat/rooms - List chat rooms
async function getChatRooms(req: NextRequest, user: any | null) {
  try {
    const { searchParams } = new URL(req.url)
    const query = ChatRoomQuerySchema.parse(Object.fromEntries(searchParams))

    const { skip, take } = createPagination(query.page, query.limit)

    const where: any = {
      isActive: true,
    }

    if (query.type) {
      where.type = query.type
    }

    if (query.gameId) {
      where.gameId = query.gameId
    }

    const [rooms, total] = await Promise.all([
      prisma.chatRoom.findMany({
        where,
        skip,
        take,
        include: {
          game: true,
          tournament: true,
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
              messages: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.chatRoom.count({ where }),
    ])

    return NextResponse.json(
      createPaginatedResponse(rooms, total, query.page, query.limit)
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

// POST /api/chat/rooms - Create chat room
async function createChatRoom(req: NextRequest, user: any | null) {
  try {
    if (!user) {
      return NextResponse.json(
        createResponse(null, 'Authentication required', 'UNAUTHORIZED'),
        { status: 401 }
      )
    }

    const body = await req.json()
    const validatedData = ChatRoomCreateSchema.parse(body)

    // Verify game exists if provided
    if (validatedData.gameId) {
      const game = await prisma.game.findUnique({
        where: { id: validatedData.gameId },
      })

      if (!game) {
        return NextResponse.json(
          createResponse(null, 'Game not found', 'NOT_FOUND'),
          { status: 404 }
        )
      }
    }

    // Verify tournament exists if provided
    if (validatedData.tournamentId) {
      const tournament = await prisma.tournament.findUnique({
        where: { id: validatedData.tournamentId },
      })

      if (!tournament) {
        return NextResponse.json(
          createResponse(null, 'Tournament not found', 'NOT_FOUND'),
          { status: 404 }
        )
      }
    }

    const room = await prisma.chatRoom.create({
      data: validatedData,
      include: {
        game: true,
        tournament: true,
      },
    })

    // Add creator as admin participant
    await prisma.chatRoomParticipant.create({
      data: {
        roomId: room.id,
        userId: user.sub,
        role: 'admin',
      },
    })

    return NextResponse.json(createResponse(room), { status: 201 })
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

export const GET = (req: NextRequest) => withOptionalAuth(req, getChatRooms)
export const POST = (req: NextRequest) => withOptionalAuth(req, createChatRoom)
