import Anthropic from '@anthropic-ai/sdk';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { getAIProvider, AI_MODELS } from './config';

// Unified AI response type
export interface AIResponse {
  content: string;
  provider: 'anthropic' | 'google';
  model: string;
}

// Unified AI client interface
export interface AIClient {
  generateText(prompt: string, systemPrompt?: string): Promise<AIResponse>;
}

// Claude client implementation
class ClaudeClient implements AIClient {
  private client: Anthropic;

  constructor() {
    if (!process.env.ANTHROPIC_API_KEY) {
      throw new Error('ANTHROPIC_API_KEY is not set');
    }
    this.client = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });
  }

  async generateText(prompt: string, systemPrompt?: string): Promise<AIResponse> {
    const response = await this.client.messages.create({
      model: AI_MODELS.claude.model,
      max_tokens: 4096,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = response.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type from Claude');
    }

    return {
      content: content.text,
      provider: 'anthropic',
      model: AI_MODELS.claude.model,
    };
  }
}

// Gemini client implementation
class GeminiClient implements AIClient {
  private client: GoogleGenerativeAI;
  private model: ReturnType<GoogleGenerativeAI['getGenerativeModel']>;

  constructor() {
    if (!process.env.GOOGLE_GEMINI_API_KEY) {
      throw new Error('GOOGLE_GEMINI_API_KEY is not set');
    }
    this.client = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY);
    this.model = this.client.getGenerativeModel({
      model: AI_MODELS.gemini.model,
    });
  }

  async generateText(prompt: string, systemPrompt?: string): Promise<AIResponse> {
    // Combine system prompt and user prompt for Gemini
    const fullPrompt = systemPrompt ? `${systemPrompt}\n\n${prompt}` : prompt;

    const result = await this.model.generateContent(fullPrompt);
    const response = result.response;
    const content = response.text();

    return {
      content,
      provider: 'google',
      model: AI_MODELS.gemini.model,
    };
  }
}

// Factory function to get the appropriate AI client
export function getAIClient(): AIClient {
  const provider = getAIProvider();

  switch (provider) {
    case 'claude':
      return new ClaudeClient();
    case 'gemini':
      return new GeminiClient();
    default:
      throw new Error(`Unknown AI provider: ${provider}`);
  }
}

// Singleton instance
let aiClientInstance: AIClient | null = null;

export function getAIClientInstance(): AIClient {
  if (!aiClientInstance) {
    aiClientInstance = getAIClient();
  }
  return aiClientInstance;
}
