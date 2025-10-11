import { prisma } from '../src/server/db'
import bcrypt from 'bcryptjs'

async function main() {
  console.log('🌱 Starting seed...')

  // Create users with pets
  const hashedPassword = await bcrypt.hash('password123', 12)

  const users = await Promise.all([
    prisma.user.create({
      data: {
        name: 'Sarah Johnson',
        email: 'sarah@example.com',
        password: hashedPassword,
        walletId: 'wallet_sarah_001',
        phone: '+1-555-0123',
        address: '123 Main St, San Francisco, CA 94102',
        pets: {
          create: [
            {
              name: 'Max',
              species: 'Dog',
              breed: 'Golden Retriever',
              sex: 'Male',
              weight: 32.5,
              birthDate: new Date('2020-03-15'),
              color: 'Golden',
              microchipId: 'CHIP001234567',
              medicalNotes: 'Allergic to chicken. Takes heartworm prevention monthly.',
              image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400',
            },
            {
              name: 'Luna',
              species: 'Cat',
              breed: 'Persian',
              sex: 'Female',
              weight: 4.2,
              birthDate: new Date('2021-08-22'),
              color: 'White',
              medicalNotes: 'Indoor cat, very calm temperament.',
              image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400',
            }
          ]
        }
      },
    }),
    prisma.user.create({
      data: {
        name: 'Mike Chen',
        email: 'mike@example.com',
        password: hashedPassword,
        walletId: 'wallet_mike_002',
        phone: '+1-555-0456',
        address: '456 Oak Ave, Los Angeles, CA 90210',
        pets: {
          create: [
            {
              name: 'Buddy',
              species: 'Dog',
              breed: 'Labrador Mix',
              sex: 'Male',
              weight: 28.0,
              birthDate: new Date('2019-11-10'),
              color: 'Black',
              microchipId: 'CHIP002345678',
              medicalNotes: 'Very active dog, loves swimming. Has hip dysplasia.',
              image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400',
            }
          ]
        }
      },
    }),
    prisma.user.create({
      data: {
        name: 'Emily Davis',
        email: 'emily@example.com',
        password: hashedPassword,
        walletId: 'wallet_emily_003',
        phone: '+1-555-0789',
        address: '789 Pine St, Seattle, WA 98101',
        pets: {
          create: [
            {
              name: 'Whiskers',
              species: 'Cat',
              breed: 'Maine Coon',
              sex: 'Male',
              weight: 6.8,
              birthDate: new Date('2020-05-12'),
              color: 'Orange Tabby',
              medicalNotes: 'Large breed cat, needs regular grooming.',
              image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400',
            },
            {
              name: 'Coco',
              species: 'Dog',
              breed: 'French Bulldog',
              sex: 'Female',
              weight: 12.5,
              birthDate: new Date('2022-01-08'),
              color: 'Brindle',
              medicalNotes: 'Brachycephalic breed, needs careful monitoring in hot weather.',
              image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400',
            }
          ]
        }
      },
    }),
  ])

  console.log('✅ Created users:', users.length)

  // Create clinics
  const clinics = await Promise.all([
    prisma.clinic.create({
      data: {
        name: 'Healthy Paws Veterinary Clinic',
        description: 'Full-service veterinary clinic providing comprehensive care for dogs and cats.',
        address: '123 Pet Care Blvd',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94102',
        country: 'USA',
        phone: '+1-415-555-0100',
        email: 'info@healthypaws.com',
        website: 'https://healthypaws.com',
        latitude: 37.7749,
        longitude: -122.4194,
        specialties: ['General', 'Surgery', 'Emergency'],
        services: ['Vaccination', 'Surgery', 'Grooming', 'Boarding'],
        openingHours: {
          monday: { open: '08:00', close: '18:00' },
          tuesday: { open: '08:00', close: '18:00' },
          wednesday: { open: '08:00', close: '18:00' },
          thursday: { open: '08:00', close: '18:00' },
          friday: { open: '08:00', close: '18:00' },
          saturday: { open: '09:00', close: '16:00' },
          sunday: { open: '10:00', close: '14:00' }
        },
        rating: 4.8,
        reviewCount: 156,
        isVerified: true,
      },
    }),
    prisma.clinic.create({
      data: {
        name: 'Pet Emergency Center',
        description: '24/7 emergency veterinary care for pets in critical condition.',
        address: '456 Emergency Way',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94103',
        country: 'USA',
        phone: '+1-415-555-0200',
        email: 'emergency@petcenter.com',
        website: 'https://petcenter.com',
        latitude: 37.7849,
        longitude: -122.4094,
        specialties: ['Emergency', 'Surgery', 'Critical Care'],
        services: ['Emergency Care', 'Surgery', 'Diagnostics'],
        openingHours: {
          monday: { open: '00:00', close: '23:59' },
          tuesday: { open: '00:00', close: '23:59' },
          wednesday: { open: '00:00', close: '23:59' },
          thursday: { open: '00:00', close: '23:59' },
          friday: { open: '00:00', close: '23:59' },
          saturday: { open: '00:00', close: '23:59' },
          sunday: { open: '00:00', close: '23:59' }
        },
        rating: 4.6,
        reviewCount: 89,
        isVerified: true,
      },
    }),
    prisma.clinic.create({
      data: {
        name: 'Feline Specialists',
        description: 'Specialized veterinary care exclusively for cats.',
        address: '789 Cat Lane',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94104',
        country: 'USA',
        phone: '+1-415-555-0300',
        email: 'cats@felinespecialists.com',
        website: 'https://felinespecialists.com',
        latitude: 37.7949,
        longitude: -122.3994,
        specialties: ['General', 'Dermatology', 'Dental'],
        services: ['Vaccination', 'Dental Care', 'Grooming'],
        openingHours: {
          monday: { open: '09:00', close: '17:00' },
          tuesday: { open: '09:00', close: '17:00' },
          wednesday: { open: '09:00', close: '17:00' },
          thursday: { open: '09:00', close: '17:00' },
          friday: { open: '09:00', close: '17:00' },
          saturday: { open: '10:00', close: '15:00' },
          sunday: { open: '00:00', close: '00:00' }
        },
        rating: 4.9,
        reviewCount: 203,
        isVerified: true,
      },
    }),
  ])

  console.log('✅ Created clinics:', clinics.length)

  // Create vaccine records for pets
  const pets = await prisma.pet.findMany()
  
  for (const pet of pets) {
    await prisma.vaccineRecord.createMany({
      data: [
        {
          vaccineName: 'Rabies',
          dateGiven: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
          nextDue: new Date(Date.now() + 335 * 24 * 60 * 60 * 1000), // 1 year from now
          vetName: 'Dr. Smith',
          notes: 'Annual rabies vaccination',
          petId: pet.id,
        },
        {
          vaccineName: 'DHPP',
          dateGiven: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000), // 60 days ago
          nextDue: new Date(Date.now() + 305 * 24 * 60 * 60 * 1000), // 1 year from now
          vetName: 'Dr. Johnson',
          notes: 'Core vaccination for dogs',
          petId: pet.id,
        },
      ]
    })
  }

  console.log('✅ Created vaccine records')

  // Create appointments
  const appointments = await Promise.all([
    prisma.appointment.create({
      data: {
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
        time: '10:00',
        duration: 30,
        type: 'Checkup',
        reason: 'Annual health checkup',
        status: 'confirmed',
        price: 85.00,
        userId: users[0].id,
        petId: pets[0].id, // Max
        clinicId: clinics[0].id,
      },
    }),
    prisma.appointment.create({
      data: {
        date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks from now
        time: '14:30',
        duration: 45,
        type: 'Vaccination',
        reason: 'Annual vaccinations due',
        status: 'pending',
        price: 120.00,
        userId: users[1].id,
        petId: pets[2].id, // Buddy
        clinicId: clinics[1].id,
      },
    }),
  ])

  console.log('✅ Created appointments:', appointments.length)

  // Create reminders
  const reminders = await Promise.all([
    prisma.reminder.create({
      data: {
        title: 'Vaccination Due',
        description: 'Max needs his annual rabies vaccination',
        type: 'vaccination',
        reminderDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
        priority: 'high',
        userId: users[0].id,
        petId: pets[0].id,
      },
    }),
    prisma.reminder.create({
      data: {
        title: 'Checkup Reminder',
        description: 'Buddy has his annual checkup coming up',
        type: 'checkup',
        reminderDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        priority: 'medium',
        userId: users[1].id,
        petId: pets[2].id,
      },
    }),
  ])

  console.log('✅ Created reminders:', reminders.length)

  // Create lost post
  const lostPost = await prisma.lostPost.create({
    data: {
      title: 'Lost Golden Retriever - Max',
      description: 'Max went missing from Golden Gate Park yesterday. He is friendly and responds to his name. Last seen wearing a blue collar with ID tags.',
      lastSeenDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      lastSeenLocation: 'Golden Gate Park, San Francisco',
      latitude: 37.7694,
      longitude: -122.4862,
      contactInfo: 'sarah@example.com, +1-555-0123',
      reward: 500.00,
      status: 'lost',
      userId: users[0].id,
      petId: pets[0].id,
    },
  })

  console.log('✅ Created lost post')

  // Create found tip
  await prisma.foundTip.create({
    data: {
      description: 'I saw a golden retriever matching this description near the playground in Golden Gate Park around 3 PM today.',
      location: 'Golden Gate Park playground',
      contactInfo: 'mike@example.com, +1-555-0456',
      lostPostId: lostPost.id,
      userId: users[1].id,
    },
  })

  console.log('✅ Created found tip')

  // Create clinic reviews
  const reviews = await Promise.all([
    prisma.clinicReview.create({
      data: {
        rating: 5,
        title: 'Excellent care for Max',
        comment: 'Dr. Smith was amazing with Max. Very knowledgeable and caring. The clinic is clean and well-organized.',
        isVerified: true,
        clinicId: clinics[0].id,
        userId: users[0].id,
      },
    }),
    prisma.clinicReview.create({
      data: {
        rating: 4,
        title: 'Good emergency service',
        comment: 'Had to bring Buddy in for an emergency. The staff was professional and quick to respond.',
        isVerified: true,
        clinicId: clinics[1].id,
        userId: users[1].id,
      },
    }),
  ])

  console.log('✅ Created clinic reviews:', reviews.length)

  console.log('🎉 Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
