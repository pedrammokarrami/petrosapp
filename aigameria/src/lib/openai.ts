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
 * Generate gaming-related content for Aigameria
 */
export async function generateGamingContent(type: 'tournament_description' | 'lfg_post' | 'news_summary', context: string) {
  const prompts = {
    tournament_description: `Generate an engaging tournament description for a gaming tournament. Context: ${context}`,
    lfg_post: `Generate a helpful LFG (Looking for Group) post for gamers. Context: ${context}`,
    news_summary: `Summarize this gaming news article in an engaging way. Context: ${context}`,
  }

  return generateContent(prompts[type], {
    temperature: 0.8,
    maxTokens: 500,
  })
}

