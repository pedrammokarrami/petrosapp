import { prisma } from '../src/server/db'
import bcrypt from 'bcryptjs'

async function main() {
  console.log('🌱 Starting seed...')

  // Create games
  const games = await Promise.all([
    prisma.game.create({
      data: {
        name: 'Valorant',
        description: 'Tactical first-person shooter',
        platforms: ['PC'],
        genres: ['FPS', 'Tactical'],
        releaseDate: new Date('2020-06-02'),
        imageUrl: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co2rpf.jpg',
      },
    }),
    prisma.game.create({
      data: {
        name: 'League of Legends',
        description: 'Multiplayer online battle arena',
        platforms: ['PC'],
        genres: ['MOBA', 'Strategy'],
        releaseDate: new Date('2009-10-27'),
        imageUrl: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co1wyy.jpg',
      },
    }),
    prisma.game.create({
      data: {
        name: 'Counter-Strike 2',
        description: 'Tactical first-person shooter',
        platforms: ['PC'],
        genres: ['FPS', 'Tactical'],
        releaseDate: new Date('2023-09-27'),
        imageUrl: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co6w2y.jpg',
      },
    }),
    prisma.game.create({
      data: {
        name: 'Dota 2',
        description: 'Multiplayer online battle arena',
        platforms: ['PC'],
        genres: ['MOBA', 'Strategy'],
        releaseDate: new Date('2013-07-09'),
        imageUrl: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co1rxy.jpg',
      },
    }),
    prisma.game.create({
      data: {
        name: 'Fortnite',
        description: 'Battle royale and creative game',
        platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
        genres: ['Battle Royale', 'Shooter'],
        releaseDate: new Date('2017-07-21'),
        imageUrl: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co1rxy.jpg',
      },
    }),
  ])

  console.log('✅ Created games:', games.length)

  // Create users with profiles
  const hashedPassword = await bcrypt.hash('password123', 12)

  const users = await Promise.all([
    prisma.user.create({
      data: {
        name: 'Alex Chen',
        email: 'alex@example.com',
        password: hashedPassword,
        walletId: 'wallet_alex_001',
        profile: {
          create: {
            gamerTag: 'AlexValorant',
            platforms: ['PC'],
            favoriteGames: ['Valorant', 'Counter-Strike 2'],
            bio: 'Competitive Valorant player looking for teammates',
            skillLevel: 'Advanced',
            microphone: true,
            timezone: 'UTC-8',
          },
        },
      },
    }),
    prisma.user.create({
      data: {
        name: 'Sarah Johnson',
        email: 'sarah@example.com',
        password: hashedPassword,
        walletId: 'wallet_sarah_002',
        profile: {
          create: {
            gamerTag: 'SarahLoL',
            platforms: ['PC'],
            favoriteGames: ['League of Legends', 'Valorant'],
            bio: 'League of Legends support main, always looking for ranked teams',
            skillLevel: 'Professional',
            microphone: true,
            timezone: 'UTC-5',
          },
        },
      },
    }),
    prisma.user.create({
      data: {
        name: 'Mike Rodriguez',
        email: 'mike@example.com',
        password: hashedPassword,
        walletId: 'wallet_mike_003',
        profile: {
          create: {
            gamerTag: 'MikeCSGO',
            platforms: ['PC'],
            favoriteGames: ['Counter-Strike 2', 'Valorant'],
            bio: 'CS:GO veteran, IGL experience, looking for serious team',
            skillLevel: 'Professional',
            microphone: true,
            timezone: 'UTC-6',
          },
        },
      },
    }),
  ])

  console.log('✅ Created users:', users.length)

  // Create LFG posts
  const lfgPosts = await Promise.all([
    prisma.lfgPost.create({
      data: {
        title: 'Looking for Valorant team - Immortal rank',
        description: 'Looking for serious team for upcoming tournaments. I play controller/sentinel.',
        gameId: games[0].id,
        userId: users[0].id,
        platform: 'PC',
        timeWindow: 'Evening',
        microphone: true,
        skillLevel: 'Advanced',
        maxPlayers: 5,
        currentPlayers: 1,
      },
    }),
    prisma.lfgPost.create({
      data: {
        title: 'League of Legends Support LFG',
        description: 'Diamond support player looking for ADC duo or team.',
        gameId: games[1].id,
        userId: users[1].id,
        platform: 'PC',
        timeWindow: 'Afternoon',
        microphone: true,
        skillLevel: 'Professional',
        maxPlayers: 2,
        currentPlayers: 1,
      },
    }),
    prisma.lfgPost.create({
      data: {
        title: 'CS:GO Team looking for IGL',
        description: 'We have 4 players, need an experienced IGL for competitive play.',
        gameId: games[2].id,
        userId: users[2].id,
        platform: 'PC',
        timeWindow: 'Evening',
        microphone: true,
        skillLevel: 'Professional',
        maxPlayers: 5,
        currentPlayers: 4,
      },
    }),
  ])

  console.log('✅ Created LFG posts:', lfgPosts.length)

  // Create tournaments
  const tournaments = await Promise.all([
    prisma.tournament.create({
      data: {
        name: 'Valorant Community Championship',
        description: 'Monthly community tournament for all skill levels',
        gameId: games[0].id,
        creatorId: users[0].id,
        platform: 'PC',
        maxParticipants: 16,
        entryFee: 10,
        prizePool: 500,
        startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
        endDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000),
        status: 'upcoming',
        rules: 'Standard Valorant tournament rules apply. Best of 3 matches.',
      },
    }),
    prisma.tournament.create({
      data: {
        name: 'League of Legends Spring Cup',
        description: '5v5 tournament with cash prizes',
        gameId: games[1].id,
        creatorId: users[1].id,
        platform: 'PC',
        maxParticipants: 8,
        entryFee: 25,
        prizePool: 1000,
        startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks from now
        endDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
        status: 'upcoming',
        rules: 'Summoner\'s Rift, best of 3 matches, standard League rules.',
      },
    }),
  ])

  console.log('✅ Created tournaments:', tournaments.length)

  // Create chat rooms
  const chatRooms = await Promise.all([
    prisma.chatRoom.create({
      data: {
        name: 'Valorant General',
        description: 'General discussion about Valorant',
        type: 'public',
        gameId: games[0].id,
        maxUsers: 100,
      },
    }),
    prisma.chatRoom.create({
      data: {
        name: 'League of Legends',
        description: 'League of Legends community chat',
        type: 'public',
        gameId: games[1].id,
        maxUsers: 100,
      },
    }),
    prisma.chatRoom.create({
      data: {
        name: 'Gaming Lounge',
        description: 'General gaming discussion',
        type: 'public',
        maxUsers: 200,
      },
    }),
  ])

  console.log('✅ Created chat rooms:', chatRooms.length)

  // Create news articles
  const newsArticles = await Promise.all([
    prisma.news.create({
      data: {
        title: 'New Valorant Agent Revealed',
        content: 'Riot Games has revealed a new agent with unique abilities that will change the meta.',
        summary: 'New agent announcement with gameplay details',
        source: 'Riot Games',
        sourceUrl: 'https://playvalorant.com/news',
        imageUrl: 'https://images.contentstack.io/v3/assets/bltb6530b271fddd0b1/blt1234567890abcdef/agent.jpg',
        gameId: games[0].id,
        publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      },
    }),
    prisma.news.create({
      data: {
        title: 'League of Legends Patch 13.24 Notes',
        content: 'Latest patch brings balance changes and new champion adjustments.',
        summary: 'Patch notes for the latest League of Legends update',
        source: 'Riot Games',
        sourceUrl: 'https://www.leagueoflegends.com/news',
        imageUrl: 'https://images.contentstack.io/v3/assets/blt1234567890abcdef/patch.jpg',
        gameId: games[1].id,
        publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      },
    }),
    prisma.news.create({
      data: {
        title: 'CS:GO 2 Major Tournament Announced',
        content: 'Valve announces the first CS:GO 2 Major tournament with $1M prize pool.',
        summary: 'Major tournament announcement for Counter-Strike 2',
        source: 'Valve',
        sourceUrl: 'https://counter-strike.net/news',
        imageUrl: 'https://steamcdn-a.akamaihd.net/csgo/major.jpg',
        gameId: games[2].id,
        publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      },
    }),
  ])

  console.log('✅ Created news articles:', newsArticles.length)

  // Add some tournament participants
  await Promise.all([
    prisma.tournamentParticipant.create({
      data: {
        tournamentId: tournaments[0].id,
        userId: users[0].id,
        status: 'registered',
        seed: 1,
      },
    }),
    prisma.tournamentParticipant.create({
      data: {
        tournamentId: tournaments[0].id,
        userId: users[1].id,
        status: 'registered',
        seed: 2,
      },
    }),
    prisma.tournamentParticipant.create({
      data: {
        tournamentId: tournaments[1].id,
        userId: users[1].id,
        status: 'registered',
        seed: 1,
      },
    }),
  ])

  console.log('✅ Created tournament participants')

  // Add some chat room participants
  await Promise.all([
    prisma.chatRoomParticipant.create({
      data: {
        roomId: chatRooms[0].id,
        userId: users[0].id,
        role: 'admin',
      },
    }),
    prisma.chatRoomParticipant.create({
      data: {
        roomId: chatRooms[0].id,
        userId: users[1].id,
        role: 'member',
      },
    }),
    prisma.chatRoomParticipant.create({
      data: {
        roomId: chatRooms[2].id,
        userId: users[2].id,
        role: 'moderator',
      },
    }),
  ])

  console.log('✅ Created chat room participants')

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
