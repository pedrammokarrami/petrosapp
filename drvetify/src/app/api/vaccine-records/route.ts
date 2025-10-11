import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const VaccineRecordCreateSchema = z.object({
  petId: z.string().min(1),
  vaccineName: z.string().min(1).max(100),
  dateGiven: z.string().datetime(),
  nextDue: z.string().datetime().optional(),
  vetName: z.string().max(100).optional(),
  notes: z.string().max(500).optional(),
})

const VaccineRecordQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  petId: z.string().optional(),
  dueSoon: z.coerce.boolean().optional(),
})

// GET /api/vaccine-records - Get vaccine records
async function getVaccineRecords(req: NextRequest, user: any) {
  try {
    const { searchParams } = new URL(req.url)
    const query = VaccineRecordQuerySchema.parse(Object.fromEntries(searchParams))

    const { skip, take } = createPagination(query.page, query.limit)

    const where: any = {
      pet: {
        userId: user.sub,
      },
    }

    if (query.petId) {
      where.petId = query.petId
    }

    if (query.dueSoon) {
      const thirtyDaysFromNow = new Date()
      thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30)
      
      where.nextDue = {
        lte: thirtyDaysFromNow,
        gte: new Date(),
      }
    }

    const [records, total] = await Promise.all([
      prisma.vaccineRecord.findMany({
        where,
        skip,
        take,
        include: {
          pet: {
            select: {
              id: true,
              name: true,
              species: true,
            },
          },
        },
        orderBy: { dateGiven: 'desc' },
      }),
      prisma.vaccineRecord.count({ where }),
    ])

    return NextResponse.json(
      createPaginatedResponse(records, total, query.page, query.limit)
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

// POST /api/vaccine-records - Create vaccine record
async function createVaccineRecord(req: NextRequest, user: any) {
  try {
    const body = await req.json()
    const validatedData = VaccineRecordCreateSchema.parse(body)

    // Verify pet belongs to user
    const pet = await prisma.pet.findFirst({
      where: {
        id: validatedData.petId,
        userId: user.sub,
      },
    })

    if (!pet) {
      return NextResponse.json(
        createResponse(null, 'Pet not found or access denied', 'NOT_FOUND'),
        { status: 404 }
      )
    }

    const record = await prisma.vaccineRecord.create({
      data: {
        ...validatedData,
        dateGiven: new Date(validatedData.dateGiven),
        nextDue: validatedData.nextDue ? new Date(validatedData.nextDue) : undefined,
      },
      include: {
        pet: {
          select: {
            id: true,
            name: true,
            species: true,
          },
        },
      },
    })

    return NextResponse.json(createResponse(record), { status: 201 })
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

export const GET = (req: NextRequest) => withAuth(req, getVaccineRecords)
export const POST = (req: NextRequest) => withAuth(req, createVaccineRecord)
