import OpenAI from 'openai'
import { getPrivateConfig } from './config-file'

let openaiInstance: OpenAI | null = null

/**
 * Create OpenAI instance using configuration
 * Server-only function
 */
export function makeOpenAI(): OpenAI {
  if (openaiInstance) {
    return openaiInstance
  }

  const config = getPrivateConfig()
  
  if (!config.OPENAI_API_KEY) {
    throw new Error('OpenAI API key not configured')
  }

  openaiInstance = new OpenAI({
    apiKey: config.OPENAI_API_KEY,
  })

  return openaiInstance
}

/**
 * Generate content using OpenAI
 */
export async function generateContent(prompt: string, options?: {
  model?: string
  maxTokens?: number
  temperature?: number
}) {
  const openai = makeOpenAI()
  
  try {
    const completion = await openai.chat.completions.create({
      model: options?.model || 'gpt-3.5-turbo',
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: options?.maxTokens || 1000,
      temperature: options?.temperature || 0.7,
    })

    return completion.choices[0]?.message?.content || ''
  } catch (error) {
    console.error('OpenAI API error:', error)
    throw new Error('Failed to generate content')
  }
}

/**
 * Generate adventure-related content for Adventurease
 */
export async function generateAdventureContent(type: 'trail_description' | 'trip_advice' | 'gear_recommendation', context: string) {
  const prompts = {
    trail_description: `Generate an engaging trail description for hikers and outdoor enthusiasts. Context: ${context}`,
    trip_advice: `Generate helpful advice for planning an outdoor adventure trip. Context: ${context}`,
    gear_recommendation: `Generate gear recommendations for outdoor activities. Context: ${context}`,
  }

  return generateContent(prompts[type], {
    temperature: 0.8,
    maxTokens: 500,
  })
}

