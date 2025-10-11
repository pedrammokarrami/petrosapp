import { NextResponse } from 'next/server'
import { getPublicConfig } from '@/lib/config-file'

export async function GET() {
  try {
    const config = getPublicConfig()
    
    return NextResponse.json(config, {
      headers: {
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        'Content-Type': 'application/json',
      },
    })
  } catch (error) {
    console.error('Failed to get public config:', error)
    
    return NextResponse.json(
      { error: 'Failed to load configuration' },
      { 
        status: 500,
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
        },
      }
    )
  }
}

