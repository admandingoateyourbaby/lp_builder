import { generateText } from 'ai';
import { anthropic } from '@ai-sdk/anthropic';
import { google } from '@ai-sdk/google';
import { AI_MODELS, type AIProvider } from './config';
import prisma from '@/lib/db/prisma';

// AI response type
export interface AIResponse {
  content: string;
  provider: AIProvider;
  model: string;
}

// Get current AI provider from database settings
export async function getAIProvider(): Promise<AIProvider> {
  try {
    // Try to get settings from database
    const settings = await prisma.settings.findUnique({
      where: { id: 'default' },
    });

    if (settings?.aiProvider) {
      return settings.aiProvider.toLowerCase() as AIProvider;
    }
  } catch (error) {
    console.warn('Could not fetch AI provider from database:', error);
  }

  // Fallback to env variable or default
  const envProvider = process.env.AI_PROVIDER as AIProvider | undefined;
  return envProvider === 'gemini' ? 'gemini' : 'claude';
}

// Get the appropriate model based on provider
function getModel(provider: AIProvider) {
  const config = AI_MODELS[provider];

  switch (provider) {
    case 'claude':
      if (!process.env.ANTHROPIC_API_KEY) {
        throw new Error('ANTHROPIC_API_KEY is not set');
      }
      return anthropic(config.model);

    case 'gemini':
      if (!process.env.GOOGLE_GEMINI_API_KEY) {
        throw new Error('GOOGLE_GEMINI_API_KEY is not set');
      }
      return google(config.model);

    default:
      throw new Error(`Unknown AI provider: ${provider}`);
  }
}

// Generate text using the configured AI provider
export async function generateAIText(
  prompt: string,
  systemPrompt?: string
): Promise<AIResponse> {
  const provider = await getAIProvider();
  const config = AI_MODELS[provider];
  const model = getModel(provider);

  const { text } = await generateText({
    model,
    system: systemPrompt,
    prompt,
    maxOutputTokens: 4096,
  });

  return {
    content: text,
    provider,
    model: config.model,
  };
}
