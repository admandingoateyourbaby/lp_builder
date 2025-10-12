import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db/prisma';
import { Prisma } from '@/lib/generated/prisma';

// GET /api/pages/[id] - Get a single page
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const page = await prisma.page.findUnique({
      where: { id },
      include: {
        template: {
          select: {
            name: true,
            schema: true,
          },
        },
      },
    });

    if (!page) {
      return NextResponse.json(
        { error: 'Page not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(page);
  } catch (error) {
    console.error('Error fetching page:', error);
    return NextResponse.json(
      { error: 'Failed to fetch page' },
      { status: 500 }
    );
  }
}

// PATCH /api/pages/[id] - Update a page
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { slug, title, content, styles, status } = body;

    // Check if page exists
    const existingPage = await prisma.page.findUnique({
      where: { id },
    });

    if (!existingPage) {
      return NextResponse.json(
        { error: 'Page not found' },
        { status: 404 }
      );
    }

    // If slug is being changed, check for duplicates
    if (slug && slug !== existingPage.slug) {
      const slugRegex = /^[a-z0-9-]+$/;
      if (!slugRegex.test(slug)) {
        return NextResponse.json(
          { error: 'Slug must be lowercase with only letters, numbers, and hyphens' },
          { status: 400 }
        );
      }

      const duplicateSlug = await prisma.page.findUnique({
        where: { slug },
      });

      if (duplicateSlug) {
        return NextResponse.json(
          { error: 'A page with this slug already exists' },
          { status: 409 }
        );
      }
    }

    // Prepare update data
    const updateData: {
      slug?: string;
      title?: string;
      content?: Prisma.InputJsonValue;
      styles?: Prisma.InputJsonValue;
      status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
      publishedAt?: Date | null;
    } = {};

    if (slug) updateData.slug = slug;
    if (title) updateData.title = title;
    if (content) updateData.content = content as unknown as Prisma.InputJsonValue;
    if (styles) updateData.styles = styles as unknown as Prisma.InputJsonValue;

    // Handle status changes
    if (status) {
      updateData.status = status;

      // Set publishedAt when publishing for the first time
      if (status === 'PUBLISHED' && existingPage.status !== 'PUBLISHED') {
        updateData.publishedAt = new Date();
      }

      // Clear publishedAt when unpublishing
      if (status === 'DRAFT' && existingPage.status === 'PUBLISHED') {
        updateData.publishedAt = null;
      }
    }

    // Update page
    const page = await prisma.page.update({
      where: { id },
      data: updateData,
      include: {
        template: {
          select: {
            name: true,
            schema: true,
          },
        },
      },
    });

    return NextResponse.json(page);
  } catch (error) {
    console.error('Error updating page:', error);
    return NextResponse.json(
      { error: 'Failed to update page' },
      { status: 500 }
    );
  }
}

// DELETE /api/pages/[id] - Delete a page
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Check if page exists
    const page = await prisma.page.findUnique({
      where: { id },
    });

    if (!page) {
      return NextResponse.json(
        { error: 'Page not found' },
        { status: 404 }
      );
    }

    // Delete page
    await prisma.page.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting page:', error);
    return NextResponse.json(
      { error: 'Failed to delete page' },
      { status: 500 }
    );
  }
}
