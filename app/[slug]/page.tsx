import { notFound } from 'next/navigation';
import prisma from '@/lib/db/prisma';
import { PagePreview } from '@/components/pages/page-preview';
import { TemplateSchema, PageContent, StyleConfig } from '@/types';
import { getGoogleFontsUrl } from '@/lib/google-fonts';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;

  const page = await prisma.page.findUnique({
    where: {
      slug,
      status: 'PUBLISHED',
    },
    select: {
      title: true,
      styles: true,
    },
  });

  if (!page) {
    return {
      title: 'Page Not Found',
    };
  }

  const pageStyles = (page.styles || {}) as unknown as StyleConfig;
  const fonts = [
    pageStyles?.fonts?.heading || 'Inter',
    pageStyles?.fonts?.body || 'Inter'
  ];
  const fontsUrl = getGoogleFontsUrl(fonts);

  return {
    title: page.title,
    other: {
      'google-fonts': fontsUrl,
    },
  };
}

export default async function PublicPage({ params }: PageProps) {
  const { slug } = await params;

  const page = await prisma.page.findUnique({
    where: {
      slug,
      status: 'PUBLISHED',
    },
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
    notFound();
  }

  const schema = (page.template.schema || {}) as unknown as TemplateSchema;
  const content = (page.content || {}) as unknown as PageContent;
  const pageStyles = (page.styles || {}) as unknown as StyleConfig;

  return (
    <PagePreview
      schema={schema}
      content={content}
      styles={pageStyles}
    />
  );
}
