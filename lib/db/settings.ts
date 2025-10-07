import prisma from './prisma';
import { AIProvider } from '@/lib/generated/prisma';

// Get or create settings (singleton pattern)
export async function getSettings() {
  let settings = await prisma.settings.findUnique({
    where: { id: 'default' },
  });

  if (!settings) {
    settings = await prisma.settings.create({
      data: {
        id: 'default',
        aiProvider: AIProvider.CLAUDE,
      },
    });
  }

  return settings;
}

// Update AI provider
export async function updateAIProvider(provider: 'CLAUDE' | 'GEMINI') {
  return await prisma.settings.upsert({
    where: { id: 'default' },
    update: { aiProvider: provider as AIProvider },
    create: {
      id: 'default',
      aiProvider: provider as AIProvider,
    },
  });
}
