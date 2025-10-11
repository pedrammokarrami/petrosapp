import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse } from '@/server/db'

const LfgJoinSchema = z.object({
  message: z.string().max(200).optional(),
})

// POST /api/lfg/[id]/join - Join an LFG post
async function joinLfgPost(req: NextRequest, user: any, { params }: { params: { id: string } }) {
  try {
    const body = await req.json()
    const validatedData = LfgJoinSchema.parse(body)

    const lfgPostId = params.id

    // Check if LFG post exists and is active
    const lfgPost = await prisma.lfgPost.findUnique({
      where: { id: lfgPostId },
      include: {
        joins: true,
      },
    })

    if (!lfgPost) {
      return NextResponse.json(
        createResponse(null, 'LFG post not found', 'NOT_FOUND'),
        { status: 404 }
      )
    }

    if (!lfgPost.isActive) {
      return NextResponse.json(
        createResponse(null, 'LFG post is no longer active', 'INACTIVE'),
        { status: 400 }
      )
    }

    if (lfgPost.userId === user.sub) {
      return NextResponse.json(
        createResponse(null, 'Cannot join your own LFG post', 'INVALID'),
        { status: 400 }
      )
    }

    // Check if already joined
    const existingJoin = await prisma.lfgJoin.findUnique({
      where: {
        lfgPostId_userId: {
          lfgPostId,
          userId: user.sub,
        },
      },
    })

    if (existingJoin) {
      return NextResponse.json(
        createResponse(null, 'Already joined this LFG post', 'DUPLICATE'),
        { status: 400 }
      )
    }

    // Check if post is full
    if (lfgPost.currentPlayers >= lfgPost.maxPlayers) {
      return NextResponse.json(
        createResponse(null, 'LFG post is full', 'FULL'),
        { status: 400 }
      )
    }

    // Create join request
    const join = await prisma.lfgJoin.create({
      data: {
        lfgPostId,
        userId: user.sub,
        message: validatedData.message,
        status: 'pending',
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

    // Update current players count
    await prisma.lfgPost.update({
      where: { id: lfgPostId },
      data: {
        currentPlayers: {
          increment: 1,
        },
      },
    })

    return NextResponse.json(createResponse(join), { status: 201 })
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

export const POST = (req: NextRequest, context: { params: { id: string } }) => 
  withAuth(req, (req, user) => joinLfgPost(req, user, context))
