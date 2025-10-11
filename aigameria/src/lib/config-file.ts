import { z } from 'zod'
import fs from 'fs'
import path from 'path'

// Zod schemas for configuration validation
const PrivateConfigSchema = z.object({
  APP_SLUG: z.string().min(1),
  DOMAIN: z.string().min(1),
  SERVER_REGION: z.string().min(1),
  DEFAULT_LOCALE: z.enum(['fa', 'en']),
  OPENAI_API_KEY: z.string().optional(),
  DATABASE_URL: z.string().optional(),
  NEXTAUTH_SECRET: z.string().optional(),
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  SUPABASE_URL: z.string().optional(),
  SUPABASE_ANON_KEY: z.string().optional(),
  UPLOADTHING_TOKEN: z.string().optional(),
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  MAPBOX_TOKEN: z.string().optional(),
  NEWS_RSS_SOURCES: z.string().optional(),
  RATE_LIMIT_RPM: z.coerce.number().min(1).max(10000).default(60),
})

const PublicConfigSchema = z.object({
  APP_SLUG: z.string().min(1),
  DOMAIN: z.string().min(1),
  SERVER_REGION: z.string().min(1),
  DEFAULT_LOCALE: z.enum(['fa', 'en']),
  RATE_LIMIT_RPM: z.coerce.number().min(1).max(10000),
})

export type PrivateConfig = z.infer<typeof PrivateConfigSchema>
export type PublicConfig = z.infer<typeof PublicConfigSchema>

// Cache for configuration
let privateConfigCache: PrivateConfig | null = null
let publicConfigCache: PublicConfig | null = null

/**
 * Parse configuration file from repo root
 */
function parseConfigFile(): Record<string, string> {
  const configPath = path.join(process.cwd(), '..', 'APP_CONFIG.txt')
  
  if (!fs.existsSync(configPath)) {
    throw new Error(`Configuration file not found at: ${configPath}`)
  }

  const configContent = fs.readFileSync(configPath, 'utf-8')
  const config: Record<string, string> = {}

  configContent.split('\n').forEach((line) => {
    const trimmedLine = line.trim()
    
    // Skip empty lines and comments
    if (!trimmedLine || trimmedLine.startsWith('#')) {
      return
    }

    const [key, ...valueParts] = trimmedLine.split('=')
    if (key && valueParts.length > 0) {
      config[key.trim()] = valueParts.join('=').trim()
    }
  })

  return config
}

/**
 * Get private configuration (server-only)
 * Contains all configuration including secrets
 */
export function getPrivateConfig(): PrivateConfig {
  if (privateConfigCache) {
    return privateConfigCache
  }

  try {
    const rawConfig = parseConfigFile()
    const validatedConfig = PrivateConfigSchema.parse(rawConfig)
    
    privateConfigCache = validatedConfig
    return validatedConfig
  } catch (error) {
    console.error('Failed to load private configuration:', error)
    throw new Error('Invalid configuration file')
  }
}

/**
 * Get public configuration (safe to expose to client)
 * Contains only non-sensitive configuration
 */
export function getPublicConfig(): PublicConfig {
  if (publicConfigCache) {
    return publicConfigCache
  }

  try {
    const rawConfig = parseConfigFile()
    const validatedConfig = PublicConfigSchema.parse(rawConfig)
    
    publicConfigCache = validatedConfig
    return validatedConfig
  } catch (error) {
    console.error('Failed to load public configuration:', error)
    throw new Error('Invalid configuration file')
  }
}

/**
 * Clear configuration cache (useful for testing)
 */
export function clearConfigCache(): void {
  privateConfigCache = null
  publicConfigCache = null
}

/**
 * Validate configuration file exists and is parseable
 */
export function validateConfig(): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  
  try {
    const config = parseConfigFile()
    PrivateConfigSchema.parse(config)
    return { valid: true, errors: [] }
  } catch (error) {
    if (error instanceof z.ZodError) {
      errors.push(...error.errors.map(err => `${err.path.join('.')}: ${err.message}`))
    } else {
      errors.push(String(error))
    }
    return { valid: false, errors }
  }
}

