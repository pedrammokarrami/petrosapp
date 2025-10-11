import { prisma } from '../src/server/db'
import bcrypt from 'bcryptjs'

async function main() {
  console.log('🌱 Starting seed...')

  // Create regions
  const regions = await Promise.all([
    prisma.region.create({
      data: {
        name: 'Sierra Nevada',
        description: 'Mountain range in California with world-class hiking and backpacking opportunities.',
        country: 'United States',
        state: 'California',
        coordinates: {
          center: { lat: 37.7749, lng: -119.4194 },
          bounds: {
            north: 38.5,
            south: 35.0,
            east: -118.0,
            west: -120.5
          }
        }
      }
    }),
    prisma.region.create({
      data: {
        name: 'Pacific Northwest',
        description: 'Lush forests and coastal trails in Washington and Oregon.',
        country: 'United States',
        state: 'Washington',
        coordinates: {
          center: { lat: 47.7511, lng: -120.7401 },
          bounds: {
            north: 49.0,
            south: 45.0,
            east: -117.0,
            west: -125.0
          }
        }
      }
    }),
    prisma.region.create({
      data: {
        name: 'Rocky Mountains',
        description: 'Iconic mountain range spanning multiple states with diverse terrain.',
        country: 'United States',
        state: 'Colorado',
        coordinates: {
          center: { lat: 39.7392, lng: -104.9903 },
          bounds: {
            north: 41.0,
            south: 37.0,
            east: -102.0,
            west: -109.0
          }
        }
      }
    })
  ])

  console.log('✅ Created regions:', regions.length)

  // Create users
  const hashedPassword = await bcrypt.hash('password123', 12)

  const users = await Promise.all([
    prisma.user.create({
      data: {
        name: 'Sarah Johnson',
        email: 'sarah@example.com',
        password: hashedPassword,
        walletId: 'wallet_sarah_001',
        bio: 'Passionate hiker and outdoor photographer. Love exploring mountain trails and capturing nature\'s beauty.',
        experience: 'Advanced',
        preferences: {
          hiking: true,
          camping: true,
          photography: true,
          backpacking: true
        }
      }
    }),
    prisma.user.create({
      data: {
        name: 'Mike Chen',
        email: 'mike@example.com',
        password: hashedPassword,
        walletId: 'wallet_mike_002',
        bio: 'Trail runner and adventure seeker. Always looking for the next challenging peak to conquer.',
        experience: 'Expert',
        preferences: {
          trail_running: true,
          mountaineering: true,
          endurance: true
        }
      }
    }),
    prisma.user.create({
      data: {
        name: 'Emily Davis',
        email: 'emily@example.com',
        password: hashedPassword,
        walletId: 'wallet_emily_003',
        bio: 'Family hiker who loves discovering new trails suitable for all ages and skill levels.',
        experience: 'Intermediate',
        preferences: {
          family_friendly: true,
          easy_trails: true,
          nature_walks: true
        }
      }
    })
  ])

  console.log('✅ Created users:', users.length)

  // Create trails
  const trails = await Promise.all([
    prisma.trail.create({
      data: {
        name: 'Half Dome Trail',
        description: 'Iconic Yosemite trail leading to the famous Half Dome summit. Features challenging cable section and stunning views.',
        difficulty: 'Expert',
        distance: 27.4,
        elevationGain: 1600,
        elevationLoss: 1600,
        estimatedTime: 480,
        trailType: 'Out and Back',
        surfaceType: ['Rock', 'Dirt'],
        features: ['Summit Views', 'Wildlife', 'Historic Sites', 'Challenging'],
        season: ['Spring', 'Summer', 'Fall'],
        dogFriendly: false,
        kidFriendly: false,
        wheelchairAccess: false,
        polyline: 'encoded_polyline_data_here',
        avgRating: 4.8,
        reviewCount: 324,
        completionCount: 1250,
        isVerified: true,
        startLatitude: 37.7462,
        startLongitude: -119.5332,
        endLatitude: 37.7459,
        endLongitude: -119.5332,
        regionId: regions[0].id
      }
    }),
    prisma.trail.create({
      data: {
        name: 'Mount Rainier Wonderland Trail',
        description: '93-mile loop around Mount Rainier featuring diverse ecosystems, glaciers, and alpine meadows.',
        difficulty: 'Hard',
        distance: 149.6,
        elevationGain: 6800,
        elevationLoss: 6800,
        estimatedTime: 7200,
        trailType: 'Loop',
        surfaceType: ['Dirt', 'Rock', 'Snow'],
        features: ['Glaciers', 'Wildlife', 'Alpine Meadows', 'Wildflowers'],
        season: ['Summer', 'Fall'],
        dogFriendly: false,
        kidFriendly: false,
        wheelchairAccess: false,
        polyline: 'encoded_polyline_data_here',
        avgRating: 4.9,
        reviewCount: 156,
        completionCount: 89,
        isVerified: true,
        startLatitude: 46.8523,
        startLongitude: -121.7603,
        endLatitude: 46.8523,
        endLongitude: -121.7603,
        regionId: regions[1].id
      }
    }),
    prisma.trail.create({
      data: {
        name: 'Emerald Lake Trail',
        description: 'Beautiful family-friendly trail in Rocky Mountain National Park leading to pristine alpine lake.',
        difficulty: 'Easy',
        distance: 5.2,
        elevationGain: 200,
        elevationLoss: 200,
        estimatedTime: 120,
        trailType: 'Out and Back',
        surfaceType: ['Dirt', 'Gravel'],
        features: ['Alpine Lake', 'Wildlife', 'Wildflowers', 'Family Friendly'],
        season: ['Spring', 'Summer', 'Fall'],
        dogFriendly: false,
        kidFriendly: true,
        wheelchairAccess: false,
        polyline: 'encoded_polyline_data_here',
        avgRating: 4.6,
        reviewCount: 892,
        completionCount: 3450,
        isVerified: true,
        startLatitude: 40.3117,
        startLongitude: -105.6444,
        endLatitude: 40.3156,
        endLongitude: -105.6494,
        regionId: regions[2].id
      }
    }),
    prisma.trail.create({
      data: {
        name: 'Pacific Crest Trail Section',
        description: 'Challenging section of the famous PCT through the Sierra Nevada with high altitude and technical terrain.',
        difficulty: 'Expert',
        distance: 45.2,
        elevationGain: 2800,
        elevationLoss: 2200,
        estimatedTime: 1440,
        trailType: 'Point to Point',
        surfaceType: ['Rock', 'Dirt', 'Snow'],
        features: ['High Altitude', 'Wildlife', 'Remote', 'Challenging'],
        season: ['Summer', 'Fall'],
        dogFriendly: false,
        kidFriendly: false,
        wheelchairAccess: false,
        polyline: 'encoded_polyline_data_here',
        avgRating: 4.7,
        reviewCount: 67,
        completionCount: 234,
        isVerified: true,
        startLatitude: 37.8129,
        startLongitude: -119.2654,
        endLatitude: 37.8744,
        endLongitude: -119.3826,
        regionId: regions[0].id
      }
    })
  ])

  console.log('✅ Created trails:', trails.length)

  // Create trail media
  const trailMedia = await Promise.all([
    prisma.trailMedia.create({
      data: {
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        type: 'image',
        caption: 'Half Dome summit view at sunrise',
        isPrimary: true,
        uploadedBy: users[0].id,
        trailId: trails[0].id
      }
    }),
    prisma.trailMedia.create({
      data: {
        url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
        type: 'image',
        caption: 'Emerald Lake reflecting the surrounding peaks',
        isPrimary: true,
        uploadedBy: users[2].id,
        trailId: trails[2].id
      }
    }),
    prisma.trailMedia.create({
      data: {
        url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800',
        type: 'image',
        caption: 'Alpine meadow on Wonderland Trail',
        isPrimary: true,
        uploadedBy: users[1].id,
        trailId: trails[1].id
      }
    })
  ])

  console.log('✅ Created trail media:', trailMedia.length)

  // Create GPX files
  const gpxFiles = await Promise.all([
    prisma.gpxFile.create({
      data: {
        name: 'Half Dome Hike - 2024-03-15',
        originalName: 'half_dome_2024_03_15.gpx',
        fileUrl: 'https://example.com/gpx/half_dome_2024_03_15.gpx',
        fileSize: 245760,
        distance: 27.4,
        elevationGain: 1600,
        elevationLoss: 1600,
        duration: 28800,
        maxElevation: 2693,
        minElevation: 1207,
        polyline: 'encoded_polyline_data_here',
        startTime: new Date('2024-03-15T06:00:00Z'),
        endTime: new Date('2024-03-15T14:00:00Z'),
        isPublic: true,
        isProcessed: true,
        userId: users[0].id,
        trailId: trails[0].id
      }
    }),
    prisma.gpxFile.create({
      data: {
        name: 'Emerald Lake Family Hike',
        originalName: 'emerald_lake_family.gpx',
        fileUrl: 'https://example.com/gpx/emerald_lake_family.gpx',
        fileSize: 128640,
        distance: 5.2,
        elevationGain: 200,
        elevationLoss: 200,
        duration: 7200,
        maxElevation: 3100,
        minElevation: 2900,
        polyline: 'encoded_polyline_data_here',
        startTime: new Date('2024-03-10T10:00:00Z'),
        endTime: new Date('2024-03-10T12:00:00Z'),
        isPublic: true,
        isProcessed: true,
        userId: users[2].id,
        trailId: trails[2].id
      }
    })
  ])

  console.log('✅ Created GPX files:', gpxFiles.length)

  // Create trips
  const trips = await Promise.all([
    prisma.trip.create({
      data: {
        name: 'Yosemite Adventure Weekend',
        description: 'Two-day hiking adventure in Yosemite National Park featuring Half Dome and other iconic trails.',
        startDate: new Date('2024-04-15T00:00:00Z'),
        endDate: new Date('2024-04-17T00:00:00Z'),
        status: 'planned',
        partySize: 4,
        notes: 'Camping at Upper Pines campground. Bring plenty of water and snacks for the Half Dome hike.',
        shareToken: 'yosemite_2024_04_15_abc123',
        isPublic: false,
        userId: users[0].id
      }
    }),
    prisma.trip.create({
      data: {
        name: 'Family Rocky Mountain Getaway',
        description: 'Easy family-friendly hikes in Rocky Mountain National Park.',
        startDate: new Date('2024-05-20T00:00:00Z'),
        endDate: new Date('2024-05-22T00:00:00Z'),
        status: 'planned',
        partySize: 6,
        notes: 'Staying at Estes Park. Perfect for kids and grandparents.',
        shareToken: 'rocky_mountain_family_2024_05_20_def456',
        isPublic: true,
        userId: users[2].id
      }
    })
  ])

  console.log('✅ Created trips:', trips.length)

  // Create trip trails
  await Promise.all([
    prisma.tripTrail.create({
      data: {
        order: 1,
        notes: 'Early start recommended. Bring headlamps.',
        tripId: trips[0].id,
        trailId: trails[0].id
      }
    }),
    prisma.tripTrail.create({
      data: {
        order: 1,
        notes: 'Perfect for kids. Bring snacks and water.',
        tripId: trips[1].id,
        trailId: trails[2].id
      }
    })
  ])

  console.log('✅ Created trip trails')

  // Create checklists
  const checklists = await Promise.all([
    prisma.checklist.create({
      data: {
        name: 'Day Hike Essentials',
        description: 'Essential gear for a day hiking trip',
        type: 'day_hike',
        isTemplate: true,
        isDefault: true,
        userId: null,
        tripId: null
      }
    }),
    prisma.checklist.create({
      data: {
        name: 'Yosemite Weekend Gear',
        description: 'Custom checklist for Yosemite adventure weekend',
        type: 'custom',
        isTemplate: false,
        isDefault: false,
        userId: users[0].id,
        tripId: trips[0].id
      }
    })
  ])

  console.log('✅ Created checklists:', checklists.length)

  // Create checklist items
  await Promise.all([
    // Day hike essentials
    prisma.checklistItem.create({
      data: {
        name: 'Water Bottle',
        description: 'At least 2 liters of water',
        category: 'hydration',
        isRequired: true,
        weight: 500,
        quantity: 2,
        order: 1,
        checklistId: checklists[0].id
      }
    }),
    prisma.checklistItem.create({
      data: {
        name: 'Trail Snacks',
        description: 'Energy bars, nuts, or other high-energy snacks',
        category: 'food',
        isRequired: true,
        weight: 200,
        quantity: 1,
        order: 2,
        checklistId: checklists[0].id
      }
    }),
    prisma.checklistItem.create({
      data: {
        name: 'First Aid Kit',
        description: 'Basic first aid supplies',
        category: 'safety',
        isRequired: true,
        weight: 300,
        quantity: 1,
        order: 3,
        checklistId: checklists[0].id
      }
    }),
    // Custom checklist items
    prisma.checklistItem.create({
      data: {
        name: 'Crampons',
        description: 'For icy sections on Half Dome approach',
        category: 'gear',
        isRequired: true,
        weight: 800,
        quantity: 1,
        order: 1,
        checklistId: checklists[1].id
      }
    }),
    prisma.checklistItem.create({
      data: {
        name: 'Gloves',
        description: 'For cable section on Half Dome',
        category: 'clothing',
        isRequired: true,
        weight: 100,
        quantity: 1,
        order: 2,
        checklistId: checklists[1].id
      }
    })
  ])

  console.log('✅ Created checklist items')

  // Create comments/reviews
  const comments = await Promise.all([
    prisma.comment.create({
      data: {
        content: 'Amazing trail! The cable section was challenging but the views from the top were absolutely worth it. Start early to avoid crowds.',
        rating: 5,
        isPublic: true,
        userId: users[0].id,
        trailId: trails[0].id
      }
    }),
    prisma.comment.create({
      data: {
        content: 'Perfect family trail. Our 8-year-old had no trouble with this one. The lake at the end is stunning!',
        rating: 5,
        isPublic: true,
        userId: users[2].id,
        trailId: trails[2].id
      }
    }),
    prisma.comment.create({
      data: {
        content: 'Epic multi-day adventure. The Wonderland Trail is a must-do for serious backpackers. Prepare for all weather conditions.',
        rating: 5,
        isPublic: true,
        userId: users[1].id,
        trailId: trails[1].id
      }
    })
  ])

  console.log('✅ Created comments:', comments.length)

  // Create trail stats
  await Promise.all([
    prisma.trailStat.create({
      data: {
        statType: 'completion_rate',
        value: 78.5,
        metadata: { total_attempts: 1250, successful_completions: 981 },
        trailId: trails[0].id
      }
    }),
    prisma.trailStat.create({
      data: {
        statType: 'average_time',
        value: 8.5,
        metadata: { unit: 'hours', sample_size: 324 },
        trailId: trails[0].id
      }
    }),
    prisma.trailStat.create({
      data: {
        statType: 'family_friendliness',
        value: 95.0,
        metadata: { kid_suitable: true, easy_access: true },
        trailId: trails[2].id
      }
    })
  ])

  console.log('✅ Created trail stats')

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
