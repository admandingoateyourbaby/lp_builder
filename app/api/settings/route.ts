import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db/prisma';
import { AIProvider } from '@/lib/generated/prisma';

// GET /api/settings - Get current settings
export async function GET() {
  try {
    let settings = await prisma.settings.findUnique({
      where: { id: 'default' },
    });

    // Create default settings if they don't exist
    if (!settings) {
      settings = await prisma.settings.create({
        data: {
          id: 'default',
          aiProvider: AIProvider.CLAUDE,
        },
      });
    }

    return NextResponse.json(settings);
  } catch (error) {
    console.error('Error fetching settings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch settings' },
      { status: 500 }
    );
  }
}

// PATCH /api/settings - Update settings
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { aiProvider } = body;

    // Validate AI provider
    if (aiProvider && !['CLAUDE', 'GEMINI'].includes(aiProvider)) {
      return NextResponse.json(
        { error: 'Invalid AI provider. Must be CLAUDE or GEMINI' },
        { status: 400 }
      );
    }

    // Upsert settings (create if doesn't exist, update if exists)
    const settings = await prisma.settings.upsert({
      where: { id: 'default' },
      update: {
        ...(aiProvider && { aiProvider: aiProvider as AIProvider }),
      },
      create: {
        id: 'default',
        aiProvider: (aiProvider as AIProvider) || AIProvider.CLAUDE,
      },
    });

    return NextResponse.json(settings);
  } catch (error) {
    console.error('Error updating settings:', error);
    return NextResponse.json(
      { error: 'Failed to update settings' },
      { status: 500 }
    );
  }
}
