import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const ReminderCreateSchema = z.object({
  petId: z.string().min(1),
  type: z.enum(['Vaccination', 'Medication', 'Checkup', 'Grooming', 'Exercise', 'Feeding', 'Other']),
  title: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  reminderDate: z.string().datetime(),
  isRecurring: z.boolean().default(false),
  recurringInterval: z.enum(['Daily', 'Weekly', 'Monthly', 'Yearly']).optional(),
  isCompleted: z.boolean().default(false),
})

const ReminderQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  petId: z.string().optional(),
  type: z.string().optional(),
  upcoming: z.coerce.boolean().optional(),
  overdue: z.coerce.boolean().optional(),
})

// GET /api/reminders - Get reminders
async function getReminders(req: NextRequest, user: any) {
  try {
    const { searchParams } = new URL(req.url)
    const query = ReminderQuerySchema.parse(Object.fromEntries(searchParams))

    const { skip, take } = createPagination(query.page, query.limit)

    const where: any = {
      pet: {
        userId: user.sub,
      },
    }

    if (query.petId) {
      where.petId = query.petId
    }

    if (query.type) {
      where.type = query.type
    }

    if (query.upcoming) {
      const now = new Date()
      const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
      
      where.reminderDate = {
        gte: now,
        lte: sevenDaysFromNow,
      }
      where.isCompleted = false
    }

    if (query.overdue) {
      where.reminderDate = {
        lt: new Date(),
      }
      where.isCompleted = false
    }

    const [reminders, total] = await Promise.all([
      prisma.reminder.findMany({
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
        orderBy: { reminderDate: 'asc' },
      }),
      prisma.reminder.count({ where }),
    ])

    return NextResponse.json(
      createPaginatedResponse(reminders, total, query.page, query.limit)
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

// POST /api/reminders - Create reminder
async function createReminder(req: NextRequest, user: any) {
  try {
    const body = await req.json()
    const validatedData = ReminderCreateSchema.parse(body)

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

    const reminder = await prisma.reminder.create({
      data: {
        ...validatedData,
        reminderDate: new Date(validatedData.reminderDate),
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

    return NextResponse.json(createResponse(reminder), { status: 201 })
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

export const GET = (req: NextRequest) => withAuth(req, getReminders)
export const POST = (req: NextRequest) => withAuth(req, createReminder)
