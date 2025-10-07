import { NextResponse } from 'next/server';
import prisma from '@/lib/db/prisma';

// GET /api/templates - List all templates
export async function GET() {
  try {
    const templates = await prisma.template.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        sourceUrl: true,
        thumbnailUrl: true,
        createdAt: true,
        updatedAt: true,
        _count: {
          select: { pages: true },
        },
      },
    });

    return NextResponse.json(templates);
  } catch (error) {
    console.error('Error fetching templates:', error);
    return NextResponse.json(
      { error: 'Failed to fetch templates' },
      { status: 500 }
    );
  }
}
