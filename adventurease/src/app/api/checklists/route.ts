import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const ChecklistCreateSchema = z.object({
  tripId: z.string().min(1),
  name: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  category: z.enum(['Gear', 'Food', 'Safety', 'Navigation', 'First Aid', 'Other']),
  items: z.array(z.object({
    name: z.string().min(1).max(200),
    isRequired: z.boolean().default(false),
    quantity: z.number().min(1).default(1),
    notes: z.string().max(500).optional(),
  })),
})

const ChecklistQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  tripId: z.string().optional(),
  category: z.string().optional(),
})

// GET /api/checklists - Get checklists
async function getChecklists(req: NextRequest, user: any) {
  try {
    const { searchParams } = new URL(req.url)
    const query = ChecklistQuerySchema.parse(Object.fromEntries(searchParams))

    const { skip, take } = createPagination(query.page, query.limit)

    const where: any = {
      trip: {
        OR: [
          { userId: user.sub }, // User's own trips
          { 
            participants: {
              some: {
                userId: user.sub,
              },
            },
          }, // Trips user is participating in
        ],
      },
    }

    if (query.tripId) {
      where.tripId = query.tripId
    }

    if (query.category) {
      where.category = query.category
    }

    const [checklists, total] = await Promise.all([
      prisma.checklist.findMany({
        where,
        skip,
        take,
        include: {
          trip: {
            select: {
              id: true,
              title: true,
              startDate: true,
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
            },
          },
          items: true,
          _count: {
            select: {
              items: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.checklist.count({ where }),
    ])

    return NextResponse.json(
      createPaginatedResponse(checklists, total, query.page, query.limit)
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

// POST /api/checklists - Create checklist
async function createChecklist(req: NextRequest, user: any) {
  try {
    const body = await req.json()
    const validatedData = ChecklistCreateSchema.parse(body)

    // Verify trip exists and user has access
    const trip = await prisma.trip.findFirst({
      where: {
        id: validatedData.tripId,
        OR: [
          { userId: user.sub },
          { 
            participants: {
              some: {
                userId: user.sub,
              },
            },
          },
        ],
      },
    })

    if (!trip) {
      return NextResponse.json(
        createResponse(null, 'Trip not found or access denied', 'NOT_FOUND'),
        { status: 404 }
      )
    }

    const checklist = await prisma.checklist.create({
      data: {
        ...validatedData,
        items: {
          create: validatedData.items,
        },
      },
      include: {
        trip: {
          select: {
            id: true,
            title: true,
            startDate: true,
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
          },
        },
        items: true,
      },
    })

    return NextResponse.json(createResponse(checklist), { status: 201 })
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

export const GET = (req: NextRequest) => withAuth(req, getChecklists)
export const POST = (req: NextRequest) => withAuth(req, createChecklist)
