import { NextRequest, NextResponse } from 'next/server'
import { withAuth } from '@/server/middleware'
import { prisma, handleDbError, createResponse } from '@/server/db'
import { getPrivateConfig } from '@/lib/config-file'
import { generateGamingContent } from '@/lib/openai'

// POST /api/news/refresh - Refresh news from RSS sources
async function refreshNews(req: NextRequest, user: any) {
  try {
    const config = getPrivateConfig()
    
    if (!config.NEWS_RSS_SOURCES) {
      return NextResponse.json(
        createResponse(null, 'RSS sources not configured', 'CONFIG_ERROR'),
        { status: 500 }
      )
    }

    const rssSources = config.NEWS_RSS_SOURCES.split(',').map(source => source.trim())
    let processedCount = 0
    const errors: string[] = []

    for (const source of rssSources) {
      try {
        // In a real implementation, you would parse RSS feeds here
        // For now, we'll create mock news entries
        const mockNews = [
          {
            title: `Breaking: New Gaming Update from ${source}`,
            content: await generateGamingContent('news_summary', `Latest gaming news from ${source}`),
            summary: 'Latest gaming industry updates and announcements',
            source: source,
            sourceUrl: source,
            imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400',
            publishedAt: new Date(),
          },
          {
            title: `Game Review: Latest Releases`,
            content: await generateGamingContent('news_summary', `Game reviews and release information from ${source}`),
            summary: 'Comprehensive reviews of the latest game releases',
            source: source,
            sourceUrl: source,
            imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
            publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
          },
        ]

        for (const newsItem of mockNews) {
          // Check if news already exists
          const existingNews = await prisma.news.findFirst({
            where: {
              title: newsItem.title,
              source: newsItem.source,
            },
          })

          if (!existingNews) {
            await prisma.news.create({
              data: newsItem,
            })
            processedCount++
          }
        }
      } catch (error) {
        console.error(`Error processing RSS source ${source}:`, error)
        errors.push(`Failed to process ${source}: ${error}`)
      }
    }

    return NextResponse.json(
      createResponse({
        processedCount,
        sources: rssSources.length,
        errors,
        timestamp: new Date().toISOString(),
      })
    )
  } catch (error) {
    const dbError = handleDbError(error)
    return NextResponse.json(dbError, { status: 500 })
  }
}

export const POST = (req: NextRequest) => withAuth(req, refreshNews)
