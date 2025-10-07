// AI Provider Configuration

export type AIProvider = 'claude' | 'gemini';

export const AI_MODELS = {
  claude: {
    name: 'Claude Sonnet 4.5',
    model: 'claude-sonnet-4-5',
    provider: 'anthropic' as const,
    description: 'Best coding model, strong reasoning and autonomous task handling',
  },
  gemini: {
    name: 'Gemini 2.5 Flash',
    model: 'gemini-2.5-flash-latest',
    provider: 'google' as const,
    description: 'Fast, efficient model with strong multimodal capabilities',
  },
} as const;

export function getAIConfig(provider: AIProvider) {
  return AI_MODELS[provider];
}
