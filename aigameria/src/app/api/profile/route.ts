import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse } from '@/server/db'

const ProfileUpdateSchema = z.object({
  gamerTag: z.string().min(1).max(50).optional(),
  platforms: z.array(z.enum(['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'])).optional(),
  favoriteGames: z.array(z.string()).optional(),
  bio: z.string().max(500).optional(),
  skillLevel: z.enum(['Beginner', 'Intermediate', 'Advanced', 'Professional']).optional(),
  microphone: z.boolean().optional(),
  timezone: z.string().optional(),
})

// GET /api/profile - Get user profile
async function getProfile(req: NextRequest, user: any) {
  try {
    const profile = await prisma.profile.findUnique({
      where: { userId: user.sub },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
            walletId: true,
          },
        },
      },
    })

    if (!profile) {
      return NextResponse.json(
        createResponse(null, 'Profile not found', 'NOT_FOUND'),
        { status: 404 }
      )
    }

    return NextResponse.json(createResponse(profile))
  } catch (error) {
    const dbError = handleDbError(error)
    return NextResponse.json(dbError, { status: 500 })
  }
}

// PUT /api/profile - Update user profile
async function updateProfile(req: NextRequest, user: any) {
  try {
    const body = await req.json()
    const validatedData = ProfileUpdateSchema.parse(body)

    // Check if profile exists
    const existingProfile = await prisma.profile.findUnique({
      where: { userId: user.sub },
    })

    if (!existingProfile) {
      // Create new profile
      const profile = await prisma.profile.create({
        data: {
          userId: user.sub,
          ...validatedData,
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              image: true,
              walletId: true,
            },
          },
        },
      })

      return NextResponse.json(createResponse(profile))
    }

    // Update existing profile
    const profile = await prisma.profile.update({
      where: { userId: user.sub },
      data: validatedData,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
            walletId: true,
          },
        },
      },
    })

    return NextResponse.json(createResponse(profile))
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

export const GET = (req: NextRequest) => withAuth(req, getProfile)
export const PUT = (req: NextRequest) => withAuth(req, updateProfile)
