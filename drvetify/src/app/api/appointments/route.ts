import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const AppointmentCreateSchema = z.object({
  petId: z.string().min(1),
  clinicId: z.string().min(1),
  appointmentType: z.enum(['Checkup', 'Vaccination', 'Surgery', 'Emergency', 'Grooming', 'Other']),
  scheduledDate: z.string().datetime(),
  notes: z.string().max(1000).optional(),
  status: z.enum(['Scheduled', 'Confirmed', 'Completed', 'Cancelled', 'No Show']).default('Scheduled'),
})

const AppointmentQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  petId: z.string().optional(),
  clinicId: z.string().optional(),
  status: z.string().optional(),
  upcoming: z.coerce.boolean().optional(),
})

// GET /api/appointments - Get appointments
async function getAppointments(req: NextRequest, user: any) {
  try {
    const { searchParams } = new URL(req.url)
    const query = AppointmentQuerySchema.parse(Object.fromEntries(searchParams))

    const { skip, take } = createPagination(query.page, query.limit)

    const where: any = {
      pet: {
        userId: user.sub,
      },
    }

    if (query.petId) {
      where.petId = query.petId
    }

    if (query.clinicId) {
      where.clinicId = query.clinicId
    }

    if (query.status) {
      where.status = query.status
    }

    if (query.upcoming) {
      where.scheduledDate = {
        gte: new Date(),
      }
    }

    const [appointments, total] = await Promise.all([
      prisma.appointment.findMany({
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
          clinic: true,
        },
        orderBy: { scheduledDate: 'asc' },
      }),
      prisma.appointment.count({ where }),
    ])

    return NextResponse.json(
      createPaginatedResponse(appointments, total, query.page, query.limit)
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

// POST /api/appointments - Create appointment
async function createAppointment(req: NextRequest, user: any) {
  try {
    const body = await req.json()
    const validatedData = AppointmentCreateSchema.parse(body)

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

    // Verify clinic exists
    const clinic = await prisma.clinic.findUnique({
      where: { id: validatedData.clinicId },
    })

    if (!clinic) {
      return NextResponse.json(
        createResponse(null, 'Clinic not found', 'NOT_FOUND'),
        { status: 404 }
      )
    }

    const appointment = await prisma.appointment.create({
      data: {
        ...validatedData,
        scheduledDate: new Date(validatedData.scheduledDate),
      },
      include: {
        pet: {
          select: {
            id: true,
            name: true,
            species: true,
          },
        },
        clinic: true,
      },
    })

    return NextResponse.json(createResponse(appointment), { status: 201 })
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

export const GET = (req: NextRequest) => withAuth(req, getAppointments)
export const POST = (req: NextRequest) => withAuth(req, createAppointment)
