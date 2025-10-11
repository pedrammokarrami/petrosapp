import { NextRequest, NextResponse } from 'next/server'
import { withOptionalAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse } from '@/server/db'

// GET /api/trails/[id] - Get trail details
async function getTrail(req: NextRequest, user: any | null, { params }: { params: { id: string } }) {
  try {
    const trailId = params.id

    const trail = await prisma.trail.findUnique({
      where: { id: trailId },
      include: {
        region: {
          select: {
            id: true,
            name: true,
            country: true,
            state: true,
            latitude: true,
            longitude: true,
          },
        },
        trips: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                image: true,
              },
            },
          },
          orderBy: { startDate: 'desc' },
          take: 5, // Recent trips
        },
        comments: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                image: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
          take: 10, // Recent comments
        },
        _count: {
          select: {
            trips: true,
            comments: true,
          },
        },
      },
    })

    if (!trail) {
      return NextResponse.json(
        createResponse(null, 'Trail not found', 'NOT_FOUND'),
        { status: 404 }
      )
    }

    return NextResponse.json(createResponse(trail))
  } catch (error) {
    const dbError = handleDbError(error)
    return NextResponse.json(dbError, { status: 500 })
  }
}

// PUT /api/trails/[id] - Update trail (admin only)
async function updateTrail(req: NextRequest, user: any | null, { params }: { params: { id: string } }) {
  try {
    if (!user) {
      return NextResponse.json(
        createResponse(null, 'Authentication required', 'UNAUTHORIZED'),
        { status: 401 }
      )
    }

    const trailId = params.id
    const body = await req.json()

    // Check if trail exists
    const existingTrail = await prisma.trail.findUnique({
      where: { id: trailId },
    })

    if (!existingTrail) {
      return NextResponse.json(
        createResponse(null, 'Trail not found', 'NOT_FOUND'),
        { status: 404 }
      )
    }

    const trail = await prisma.trail.update({
      where: { id: trailId },
      data: body,
      include: {
        region: {
          select: {
            id: true,
            name: true,
            country: true,
            state: true,
          },
        },
      },
    })

    return NextResponse.json(createResponse(trail))
  } catch (error) {
    const dbError = handleDbError(error)
    return NextResponse.json(dbError, { status: 500 })
  }
}

// DELETE /api/trails/[id] - Delete trail (admin only)
async function deleteTrail(req: NextRequest, user: any | null, { params }: { params: { id: string } }) {
  try {
    if (!user) {
      return NextResponse.json(
        createResponse(null, 'Authentication required', 'UNAUTHORIZED'),
        { status: 401 }
      )
    }

    const trailId = params.id

    // Check if trail exists
    const existingTrail = await prisma.trail.findUnique({
      where: { id: trailId },
    })

    if (!existingTrail) {
      return NextResponse.json(
        createResponse(null, 'Trail not found', 'NOT_FOUND'),
        { status: 404 }
      )
    }

    // Soft delete by setting isActive to false
    await prisma.trail.update({
      where: { id: trailId },
      data: { isActive: false },
    })

    return NextResponse.json(createResponse({ success: true }))
  } catch (error) {
    const dbError = handleDbError(error)
    return NextResponse.json(dbError, { status: 500 })
  }
}

export const GET = (req: NextRequest, context: { params: { id: string } }) => 
  withOptionalAuth(req, (req, user) => getTrail(req, user, context))

export const PUT = (req: NextRequest, context: { params: { id: string } }) => 
  withOptionalAuth(req, (req, user) => updateTrail(req, user, context))

export const DELETE = (req: NextRequest, context: { params: { id: string } }) => 
  withOptionalAuth(req, (req, user) => deleteTrail(req, user, context))
