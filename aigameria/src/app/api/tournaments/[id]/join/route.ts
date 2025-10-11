import { NextRequest, NextResponse } from 'next/server'
import { withAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse } from '@/server/db'

// POST /api/tournaments/[id]/join - Join a tournament
async function joinTournament(req: NextRequest, user: any, { params }: { params: { id: string } }) {
  try {
    const tournamentId = params.id

    // Check if tournament exists
    const tournament = await prisma.tournament.findUnique({
      where: { id: tournamentId },
      include: {
        participants: true,
      },
    })

    if (!tournament) {
      return NextResponse.json(
        createResponse(null, 'Tournament not found', 'NOT_FOUND'),
        { status: 404 }
      )
    }

    if (tournament.status !== 'upcoming') {
      return NextResponse.json(
        createResponse(null, 'Tournament is not accepting new participants', 'INACTIVE'),
        { status: 400 }
      )
    }

    if (tournament.creatorId === user.sub) {
      return NextResponse.json(
        createResponse(null, 'Cannot join your own tournament', 'INVALID'),
        { status: 400 }
      )
    }

    // Check if already joined
    const existingParticipant = await prisma.tournamentParticipant.findUnique({
      where: {
        tournamentId_userId: {
          tournamentId,
          userId: user.sub,
        },
      },
    })

    if (existingParticipant) {
      return NextResponse.json(
        createResponse(null, 'Already joined this tournament', 'DUPLICATE'),
        { status: 400 }
      )
    }

    // Check if tournament is full
    if (tournament.participants.length >= tournament.maxParticipants) {
      return NextResponse.json(
        createResponse(null, 'Tournament is full', 'FULL'),
        { status: 400 }
      )
    }

    // Create participant
    const participant = await prisma.tournamentParticipant.create({
      data: {
        tournamentId,
        userId: user.sub,
        status: 'registered',
        seed: tournament.participants.length + 1,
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
        tournament: {
          select: {
            id: true,
            name: true,
            startDate: true,
          },
        },
      },
    })

    return NextResponse.json(createResponse(participant), { status: 201 })
  } catch (error) {
    const dbError = handleDbError(error)
    return NextResponse.json(dbError, { status: 500 })
  }
}

export const POST = (req: NextRequest, context: { params: { id: string } }) => 
  withAuth(req, (req, user) => joinTournament(req, user, context))
