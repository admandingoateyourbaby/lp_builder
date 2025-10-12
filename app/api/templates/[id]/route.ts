import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db/prisma';
import { Prisma } from '@/lib/generated/prisma';

interface RouteContext {
  params: Promise<{ id: string }>;
}

// GET /api/templates/[id] - Get a single template
export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    const template = await prisma.template.findUnique({
      where: { id },
      include: {
        _count: {
          select: { pages: true },
        },
      },
    });

    if (!template) {
      return NextResponse.json(
        { error: 'Template not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(template);
  } catch (error) {
    console.error('Error fetching template:', error);
    return NextResponse.json(
      { error: 'Failed to fetch template' },
      { status: 500 }
    );
  }
}

// PUT /api/templates/[id] - Update a template
export async function PUT(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const { name, sourceUrl, thumbnailUrl, schema } = body;

    // Validate required fields
    if (!name || !sourceUrl || !thumbnailUrl || !schema) {
      return NextResponse.json(
        { error: 'Missing required fields: name, sourceUrl, thumbnailUrl, schema' },
        { status: 400 }
      );
    }

    // Validate schema structure
    if (!schema.sections || !Array.isArray(schema.sections)) {
      return NextResponse.json(
        { error: 'Invalid schema: must have sections array' },
        { status: 400 }
      );
    }

    if (!schema.defaultStyles || typeof schema.defaultStyles !== 'object') {
      return NextResponse.json(
        { error: 'Invalid schema: must have defaultStyles object' },
        { status: 400 }
      );
    }

    // Check if template exists
    const existingTemplate = await prisma.template.findUnique({
      where: { id },
    });

    if (!existingTemplate) {
      return NextResponse.json(
        { error: 'Template not found' },
        { status: 404 }
      );
    }

    // Update template
    const updatedTemplate = await prisma.template.update({
      where: { id },
      data: {
        name,
        sourceUrl,
        thumbnailUrl,
        schema: schema as unknown as Prisma.InputJsonValue,
      },
      include: {
        _count: {
          select: { pages: true },
        },
      },
    });

    return NextResponse.json(updatedTemplate);
  } catch (error) {
    console.error('Error updating template:', error);
    return NextResponse.json(
      { error: 'Failed to update template' },
      { status: 500 }
    );
  }
}

// DELETE /api/templates/[id] - Delete a template and all its pages
export async function DELETE(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    // Check if template exists
    const template = await prisma.template.findUnique({
      where: { id },
      include: {
        _count: {
          select: { pages: true },
        },
      },
    });

    if (!template) {
      return NextResponse.json(
        { error: 'Template not found' },
        { status: 404 }
      );
    }

    // Delete all pages first (due to onDelete: Restrict in schema)
    await prisma.page.deleteMany({
      where: { templateId: id },
    });

    // Then delete the template
    await prisma.template.delete({
      where: { id },
    });

    return NextResponse.json({
      message: 'Template and associated pages deleted successfully',
      deletedPages: template._count.pages,
    });
  } catch (error) {
    console.error('Error deleting template:', error);
    return NextResponse.json(
      { error: 'Failed to delete template' },
      { status: 500 }
    );
  }
}
