import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withOptionalAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const ClinicCreateSchema = z.object({
  name: z.string().min(1).max(200),
  address: z.string().min(1).max(500),
  phone: z.string().min(1).max(20),
  email: z.string().email().optional(),
  website: z.string().url().optional(),
  services: z.array(z.string()).optional(),
  emergency: z.boolean().default(false),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  rating: z.number().min(1).max(5).optional(),
})

const ClinicQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  search: z.string().optional(),
  emergency: z.coerce.boolean().optional(),
  services: z.string().optional(),
  latitude: z.coerce.number().optional(),
  longitude: z.coerce.number().optional(),
  radius: z.coerce.number().min(1).max(100).default(10), // km
})

// GET /api/clinics - Search clinics
async function getClinics(req: NextRequest, user: any | null) {
  try {
    const { searchParams } = new URL(req.url)
    const query = ClinicQuerySchema.parse(Object.fromEntries(searchParams))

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

    if (query.emergency !== undefined) {
      where.emergency = query.emergency
    }

    if (query.services) {
      where.services = {
        has: query.services,
      }
    }

    // Location-based filtering (simplified - in production use PostGIS)
    if (query.latitude && query.longitude) {
      // This is a simplified distance filter
      // In production, use PostGIS or a geospatial database
      where.latitude = {
        gte: query.latitude - (query.radius / 111), // Rough km to degrees
        lte: query.latitude + (query.radius / 111),
      }
      where.longitude = {
        gte: query.longitude - (query.radius / (111 * Math.cos(query.latitude * Math.PI / 180))),
        lte: query.longitude + (query.radius / (111 * Math.cos(query.latitude * Math.PI / 180))),
      }
    }

    const [clinics, total] = await Promise.all([
      prisma.clinic.findMany({
        where,
        skip,
        take,
        include: {
          _count: {
            select: {
              appointments: true,
              reviews: true,
            },
          },
        },
        orderBy: [
          { emergency: 'desc' },
          { rating: 'desc' },
          { name: 'asc' },
        ],
      }),
      prisma.clinic.count({ where }),
    ])

    return NextResponse.json(
      createPaginatedResponse(clinics, total, query.page, query.limit)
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

// POST /api/clinics - Create clinic (admin only)
async function createClinic(req: NextRequest, user: any | null) {
  try {
    if (!user) {
      return NextResponse.json(
        createResponse(null, 'Authentication required', 'UNAUTHORIZED'),
        { status: 401 }
      )
    }

    const body = await req.json()
    const validatedData = ClinicCreateSchema.parse(body)

    const clinic = await prisma.clinic.create({
      data: validatedData,
    })

    return NextResponse.json(createResponse(clinic), { status: 201 })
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

export const GET = (req: NextRequest) => withOptionalAuth(req, getClinics)
export const POST = (req: NextRequest) => withOptionalAuth(req, createClinic)
