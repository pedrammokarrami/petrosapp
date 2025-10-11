import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse } from '@/server/db'

const GpxUploadSchema = z.object({
  trailId: z.string().min(1),
  gpxData: z.string().min(1), // Base64 encoded GPX data
  fileName: z.string().min(1).max(200),
})

// POST /api/gpx/upload - Upload GPX file for trail
async function uploadGpx(req: NextRequest, user: any) {
  try {
    const body = await req.json()
    const validatedData = GpxUploadSchema.parse(body)

    // Verify trail exists
    const trail = await prisma.trail.findUnique({
      where: { id: validatedData.trailId },
    })

    if (!trail) {
      return NextResponse.json(
        createResponse(null, 'Trail not found', 'NOT_FOUND'),
        { status: 404 }
      )
    }

    // In a real implementation, you would:
    // 1. Parse the GPX data
    // 2. Extract waypoints, elevation data, etc.
    // 3. Store the processed data in the database
    // 4. Update the trail with the GPX information

    // For now, we'll create a simple GPX record
    const gpxRecord = await prisma.gpxFile.create({
      data: {
        trailId: validatedData.trailId,
        fileName: validatedData.fileName,
        fileSize: validatedData.gpxData.length,
        uploadedBy: user.sub,
        // In production, you would parse and store actual GPX data
        waypoints: [], // Parsed waypoints
        elevationProfile: [], // Elevation data
        totalDistance: trail.length, // Calculated from GPX
        totalElevationGain: trail.elevationGain || 0, // Calculated from GPX
      },
      include: {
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
        uploader: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    })

    return NextResponse.json(createResponse(gpxRecord), { status: 201 })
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

export const POST = (req: NextRequest) => withAuth(req, uploadGpx)
