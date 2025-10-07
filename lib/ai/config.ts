// AI Provider Configuration

export type AIProvider = 'claude' | 'gemini';

export const AI_MODELS = {
  claude: {
    name: 'Claude 3.5 Sonnet',
    model: 'claude-3-5-sonnet-20241022',
    provider: 'anthropic' as const,
  },
  gemini: {
    name: 'Gemini 2.0 Flash',
    model: 'gemini-2.0-flash-exp',
    provider: 'google' as const,
  },
} as const;

export function getAIProvider(): AIProvider {
  const provider = process.env.AI_PROVIDER as AIProvider | undefined;

  if (provider && (provider === 'claude' || provider === 'gemini')) {
    return provider;
  }

  // Default to claude
  return 'claude';
}

export function getAIConfig() {
  const provider = getAIProvider();
  return AI_MODELS[provider];
}
