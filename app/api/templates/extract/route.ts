import { NextRequest, NextResponse } from 'next/server';
import { scrapeLandingPage, isValidUrl } from '@/lib/scraper';
import { analyzeLandingPage, createFallbackSchema } from '@/lib/template-analyzer';
import { uploadScreenshot, generateScreenshotFilename } from '@/lib/blob';
import prisma from '@/lib/db/prisma';
import { Prisma } from '@/lib/generated/prisma';

export const maxDuration = 300; // 5 minutes for scraping and AI analysis

// POST /api/templates/extract
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url, name } = body;

    // Validate inputs
    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      );
    }

    if (!isValidUrl(url)) {
      return NextResponse.json(
        { error: 'Invalid URL format' },
        { status: 400 }
      );
    }

    // Step 1: Scrape the landing page
    console.log(`Scraping landing page: ${url}`);
    let scrapedPage;
    try {
      scrapedPage = await scrapeLandingPage(url);
    } catch (error) {
      console.error('Scraping failed:', error);
      return NextResponse.json(
        { error: 'Failed to scrape the landing page. Please check the URL and try again.' },
        { status: 500 }
      );
    }

    // Step 2: Analyze with AI
    console.log('Analyzing page structure with AI...');
    let schema;
    try {
      schema = await analyzeLandingPage(
        scrapedPage.html,
        scrapedPage.css,
        scrapedPage.url,
        scrapedPage.title,
        scrapedPage.layoutData
      );
    } catch (error) {
      console.error('AI analysis failed:', error);
      // Use fallback schema if AI fails
      console.log('Using fallback schema');
      schema = createFallbackSchema();
    }

    // Step 3: Create template in database first (to get ID)
    console.log('Creating template in database...');
    const template = await prisma.template.create({
      data: {
        name: name || scrapedPage.title || 'Untitled Template',
        sourceUrl: url,
        schema: schema as unknown as Prisma.InputJsonValue,
        thumbnailUrl: '', // Will update after upload
      },
    });

    // Step 4: Upload screenshot to Vercel Blob
    console.log('Uploading screenshot...');
    let thumbnailUrl;
    try {
      const filename = generateScreenshotFilename(template.id);
      thumbnailUrl = await uploadScreenshot(scrapedPage.screenshot, filename);

      // Update template with thumbnail URL
      await prisma.template.update({
        where: { id: template.id },
        data: { thumbnailUrl },
      });
    } catch (error) {
      console.error('Screenshot upload failed:', error);
      // Continue without screenshot - not critical
      thumbnailUrl = '';
    }

    console.log(`Template created successfully: ${template.id}`);

    // Return the created template
    return NextResponse.json({
      id: template.id,
      name: template.name,
      sourceUrl: template.sourceUrl,
      schema: template.schema,
      thumbnailUrl: thumbnailUrl || template.thumbnailUrl,
      createdAt: template.createdAt,
    });
  } catch (error) {
    console.error('Template extraction error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred during template extraction' },
      { status: 500 }
    );
  }
}
