import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const MessageCreateSchema = z.object({
  content: z.string().min(1).max(2000),
  type: z.enum(['text', 'image', 'system']).default('text'),
})

const MessageQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(50),
})

// GET /api/chat/rooms/[id]/messages - Get chat messages
async function getMessages(req: NextRequest, user: any, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(req.url)
    const query = MessageQuerySchema.parse(Object.fromEntries(searchParams))

    const { skip, take } = createPagination(query.page, query.limit)
    const roomId = params.id

    // Check if user has access to the room
    const participant = await prisma.chatRoomParticipant.findUnique({
      where: {
        roomId_userId: {
          roomId,
          userId: user.sub,
        },
      },
    })

    if (!participant) {
      return NextResponse.json(
        createResponse(null, 'Access denied to chat room', 'FORBIDDEN'),
        { status: 403 }
      )
    }

    const [messages, total] = await Promise.all([
      prisma.chatMessage.findMany({
        where: { roomId },
        skip,
        take,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              image: true,
              profile: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.chatMessage.count({ where: { roomId } }),
    ])

    return NextResponse.json(
      createPaginatedResponse(messages.reverse(), total, query.page, query.limit)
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

// POST /api/chat/rooms/[id]/messages - Send message
async function sendMessage(req: NextRequest, user: any, { params }: { params: { id: string } }) {
  try {
    const body = await req.json()
    const validatedData = MessageCreateSchema.parse(body)
    const roomId = params.id

    // Check if user has access to the room
    const participant = await prisma.chatRoomParticipant.findUnique({
      where: {
        roomId_userId: {
          roomId,
          userId: user.sub,
        },
      },
    })

    if (!participant) {
      return NextResponse.json(
        createResponse(null, 'Access denied to chat room', 'FORBIDDEN'),
        { status: 403 }
      )
    }

    const message = await prisma.chatMessage.create({
      data: {
        roomId,
        userId: user.sub,
        content: validatedData.content,
        type: validatedData.type,
      },
      include: {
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

    return NextResponse.json(createResponse(message), { status: 201 })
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

export const GET = (req: NextRequest, context: { params: { id: string } }) => 
  withAuth(req, (req, user) => getMessages(req, user, context))

export const POST = (req: NextRequest, context: { params: { id: string } }) => 
  withAuth(req, (req, user) => sendMessage(req, user, context))
