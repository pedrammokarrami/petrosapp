import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { withAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse, createPagination, createPaginatedResponse } from '@/server/db'

const PetCreateSchema = z.object({
  name: z.string().min(1).max(50),
  species: z.enum(['Dog', 'Cat', 'Bird', 'Fish', 'Reptile', 'Other']),
  breed: z.string().max(100).optional(),
  sex: z.enum(['Male', 'Female']),
  weight: z.number().min(0.1).max(200).optional(),
  birthDate: z.string().datetime().optional(),
  color: z.string().max(50).optional(),
  microchipId: z.string().max(50).optional(),
  medicalNotes: z.string().max(2000).optional(),
  image: z.string().url().optional(),
})

const PetQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  species: z.string().optional(),
})

// GET /api/pets - Get user's pets
async function getPets(req: NextRequest, user: any) {
  try {
    const { searchParams } = new URL(req.url)
    const query = PetQuerySchema.parse(Object.fromEntries(searchParams))

    const { skip, take } = createPagination(query.page, query.limit)

    const where: any = {
      userId: user.sub,
      isActive: true,
    }

    if (query.species) {
      where.species = query.species
    }

    const [pets, total] = await Promise.all([
      prisma.pet.findMany({
        where,
        skip,
        take,
        include: {
          vaccineRecords: true,
          appointments: {
            include: {
              clinic: true,
            },
          },
          _count: {
            select: {
              vaccineRecords: true,
              appointments: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.pet.count({ where }),
    ])

    return NextResponse.json(
      createPaginatedResponse(pets, total, query.page, query.limit)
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

// POST /api/pets - Create new pet
async function createPet(req: NextRequest, user: any) {
  try {
    const body = await req.json()
    const validatedData = PetCreateSchema.parse(body)

    const pet = await prisma.pet.create({
      data: {
        ...validatedData,
        userId: user.sub,
        birthDate: validatedData.birthDate ? new Date(validatedData.birthDate) : undefined,
      },
      include: {
        vaccineRecords: true,
        appointments: true,
      },
    })

    return NextResponse.json(createResponse(pet), { status: 201 })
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

export const GET = (req: NextRequest) => withAuth(req, getPets)
export const POST = (req: NextRequest) => withAuth(req, createPet)
