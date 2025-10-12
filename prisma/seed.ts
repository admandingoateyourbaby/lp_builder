import { PrismaClient } from '../lib/generated/prisma';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Example SaaS Landing Page Template
  const saasTemplate = await prisma.template.upsert({
    where: { id: 'seed-saas-template' },
    update: {},
    create: {
      id: 'seed-saas-template',
      name: 'SaaS Landing Page',
      sourceUrl: 'https://example.com/saas',
      thumbnailUrl: 'https://via.placeholder.com/1200x800/3B82F6/FFFFFF?text=SaaS+Template',
      schema: {
        sections: [
          {
            id: 'hero',
            type: 'hero',
            label: 'Hero Section',
            layout: 'centered',
            slots: [
              {
                id: 'headline',
                type: 'text',
                label: 'Headline',
                placeholder: 'Your SaaS Solution',
                required: true,
              },
              {
                id: 'subheadline',
                type: 'long-text',
                label: 'Subheadline',
                placeholder: 'Describe your product benefits',
                required: true,
              },
              {
                id: 'cta-text',
                type: 'text',
                label: 'CTA Button Text',
                placeholder: 'Start Free Trial',
                required: true,
              },
              {
                id: 'cta-link',
                type: 'link',
                label: 'CTA Button Link',
                placeholder: 'https://example.com/signup',
                required: true,
              },
              {
                id: 'hero-image',
                type: 'image',
                label: 'Hero Image',
                placeholder: 'Product screenshot or illustration',
                required: false,
              },
            ],
          },
          {
            id: 'features',
            type: 'features',
            label: 'Features Section',
            layout: 'three-column',
            slots: [
              {
                id: 'features-headline',
                type: 'text',
                label: 'Section Headline',
                placeholder: 'Powerful Features',
                required: true,
              },
              {
                id: 'feature-1-title',
                type: 'text',
                label: 'Feature 1 Title',
                placeholder: 'Feature name',
                required: true,
              },
              {
                id: 'feature-1-description',
                type: 'long-text',
                label: 'Feature 1 Description',
                placeholder: 'Describe this feature',
                required: true,
              },
              {
                id: 'feature-2-title',
                type: 'text',
                label: 'Feature 2 Title',
                placeholder: 'Feature name',
                required: true,
              },
              {
                id: 'feature-2-description',
                type: 'long-text',
                label: 'Feature 2 Description',
                placeholder: 'Describe this feature',
                required: true,
              },
              {
                id: 'feature-3-title',
                type: 'text',
                label: 'Feature 3 Title',
                placeholder: 'Feature name',
                required: true,
              },
              {
                id: 'feature-3-description',
                type: 'long-text',
                label: 'Feature 3 Description',
                placeholder: 'Describe this feature',
                required: true,
              },
            ],
          },
          {
            id: 'cta',
            type: 'cta',
            label: 'Call to Action',
            layout: 'centered',
            slots: [
              {
                id: 'cta-headline',
                type: 'text',
                label: 'CTA Headline',
                placeholder: 'Ready to get started?',
                required: true,
              },
              {
                id: 'cta-button-text',
                type: 'text',
                label: 'Button Text',
                placeholder: 'Start Free Trial',
                required: true,
              },
              {
                id: 'cta-button-link',
                type: 'link',
                label: 'Button Link',
                placeholder: 'https://example.com/signup',
                required: true,
              },
            ],
          },
          {
            id: 'footer',
            type: 'footer',
            label: 'Footer',
            layout: 'centered',
            slots: [
              {
                id: 'copyright',
                type: 'text',
                label: 'Copyright Text',
                placeholder: '© 2025 Your Company. All rights reserved.',
                required: true,
              },
            ],
          },
        ],
        defaultStyles: {
          colors: {
            primary: '#3B82F6',
            secondary: '#1E40AF',
            accent: '#F59E0B',
            background: '#FFFFFF',
            text: '#1F2937',
          },
          fonts: {
            heading: 'Inter',
            body: 'Inter',
          },
        },
      },
    },
  });

  // Example Product Landing Page Template
  const productTemplate = await prisma.template.upsert({
    where: { id: 'seed-product-template' },
    update: {},
    create: {
      id: 'seed-product-template',
      name: 'Product Landing Page',
      sourceUrl: 'https://example.com/product',
      thumbnailUrl: 'https://via.placeholder.com/1200x800/10B981/FFFFFF?text=Product+Template',
      schema: {
        sections: [
          {
            id: 'hero',
            type: 'hero',
            label: 'Hero Section',
            layout: 'split',
            slots: [
              {
                id: 'headline',
                type: 'text',
                label: 'Product Name',
                placeholder: 'Amazing Product',
                required: true,
              },
              {
                id: 'tagline',
                type: 'text',
                label: 'Tagline',
                placeholder: 'The best solution for...',
                required: true,
              },
              {
                id: 'description',
                type: 'rich-text',
                label: 'Product Description',
                placeholder: 'Detailed product description with formatting',
                required: true,
              },
              {
                id: 'product-image',
                type: 'image',
                label: 'Product Image',
                placeholder: 'High-quality product photo',
                required: true,
              },
              {
                id: 'cta-text',
                type: 'text',
                label: 'CTA Button Text',
                placeholder: 'Buy Now',
                required: true,
              },
              {
                id: 'cta-link',
                type: 'link',
                label: 'CTA Button Link',
                placeholder: 'https://example.com/buy',
                required: true,
              },
            ],
          },
          {
            id: 'features',
            type: 'features',
            label: 'Key Features',
            layout: 'two-column',
            slots: [
              {
                id: 'features-headline',
                type: 'text',
                label: 'Section Headline',
                placeholder: 'Why Choose Us',
                required: true,
              },
              {
                id: 'feature-1-title',
                type: 'text',
                label: 'Feature 1',
                placeholder: 'High Quality',
                required: true,
              },
              {
                id: 'feature-1-desc',
                type: 'long-text',
                label: 'Feature 1 Details',
                placeholder: 'Description',
                required: true,
              },
              {
                id: 'feature-2-title',
                type: 'text',
                label: 'Feature 2',
                placeholder: 'Fast Shipping',
                required: true,
              },
              {
                id: 'feature-2-desc',
                type: 'long-text',
                label: 'Feature 2 Details',
                placeholder: 'Description',
                required: true,
              },
            ],
          },
          {
            id: 'testimonials',
            type: 'testimonials',
            label: 'Customer Reviews',
            layout: 'grid',
            slots: [
              {
                id: 'testimonial-1',
                type: 'rich-text',
                label: 'Review 1',
                placeholder: 'Customer testimonial',
                required: false,
              },
              {
                id: 'testimonial-2',
                type: 'rich-text',
                label: 'Review 2',
                placeholder: 'Customer testimonial',
                required: false,
              },
            ],
          },
          {
            id: 'footer',
            type: 'footer',
            label: 'Footer',
            layout: 'centered',
            slots: [
              {
                id: 'contact-email',
                type: 'text',
                label: 'Contact Email',
                placeholder: 'contact@example.com',
                required: false,
              },
              {
                id: 'copyright',
                type: 'text',
                label: 'Copyright',
                placeholder: '© 2025 Company Name',
                required: true,
              },
            ],
          },
        ],
        defaultStyles: {
          colors: {
            primary: '#10B981',
            secondary: '#059669',
            accent: '#F59E0B',
            background: '#FFFFFF',
            text: '#111827',
          },
          fonts: {
            heading: 'Poppins',
            body: 'Inter',
          },
        },
      },
    },
  });

  // Example Service Landing Page Template
  const serviceTemplate = await prisma.template.upsert({
    where: { id: 'seed-service-template' },
    update: {},
    create: {
      id: 'seed-service-template',
      name: 'Service Landing Page',
      sourceUrl: 'https://example.com/service',
      thumbnailUrl: 'https://via.placeholder.com/1200x800/8B5CF6/FFFFFF?text=Service+Template',
      schema: {
        sections: [
          {
            id: 'hero',
            type: 'hero',
            label: 'Hero Section',
            layout: 'centered',
            slots: [
              {
                id: 'headline',
                type: 'text',
                label: 'Service Headline',
                placeholder: 'Professional Services',
                required: true,
              },
              {
                id: 'subheadline',
                type: 'rich-text',
                label: 'Service Description',
                placeholder: 'What we do and how we help',
                required: true,
              },
              {
                id: 'cta-text',
                type: 'text',
                label: 'CTA Text',
                placeholder: 'Get a Quote',
                required: true,
              },
              {
                id: 'cta-link',
                type: 'link',
                label: 'CTA Link',
                placeholder: 'https://example.com/contact',
                required: true,
              },
            ],
          },
          {
            id: 'services',
            type: 'features',
            label: 'Our Services',
            layout: 'three-column',
            slots: [
              {
                id: 'services-headline',
                type: 'text',
                label: 'Section Title',
                placeholder: 'What We Offer',
                required: true,
              },
              {
                id: 'service-1-name',
                type: 'text',
                label: 'Service 1 Name',
                placeholder: 'Consulting',
                required: true,
              },
              {
                id: 'service-1-description',
                type: 'long-text',
                label: 'Service 1 Description',
                placeholder: 'Service details',
                required: true,
              },
              {
                id: 'service-2-name',
                type: 'text',
                label: 'Service 2 Name',
                placeholder: 'Implementation',
                required: true,
              },
              {
                id: 'service-2-description',
                type: 'long-text',
                label: 'Service 2 Description',
                placeholder: 'Service details',
                required: true,
              },
              {
                id: 'service-3-name',
                type: 'text',
                label: 'Service 3 Name',
                placeholder: 'Support',
                required: true,
              },
              {
                id: 'service-3-description',
                type: 'long-text',
                label: 'Service 3 Description',
                placeholder: 'Service details',
                required: true,
              },
            ],
          },
          {
            id: 'cta',
            type: 'cta',
            label: 'Contact CTA',
            layout: 'centered',
            slots: [
              {
                id: 'cta-headline',
                type: 'text',
                label: 'CTA Headline',
                placeholder: 'Ready to work together?',
                required: true,
              },
              {
                id: 'cta-button',
                type: 'text',
                label: 'Button Text',
                placeholder: 'Contact Us',
                required: true,
              },
              {
                id: 'cta-link',
                type: 'link',
                label: 'Button Link',
                placeholder: 'https://example.com/contact',
                required: true,
              },
            ],
          },
          {
            id: 'footer',
            type: 'footer',
            label: 'Footer',
            layout: 'centered',
            slots: [
              {
                id: 'copyright',
                type: 'text',
                label: 'Copyright',
                placeholder: '© 2025 Service Provider',
                required: true,
              },
            ],
          },
        ],
        defaultStyles: {
          colors: {
            primary: '#8B5CF6',
            secondary: '#7C3AED',
            accent: '#EC4899',
            background: '#FFFFFF',
            text: '#1F2937',
          },
          fonts: {
            heading: 'Montserrat',
            body: 'Open Sans',
          },
        },
      },
    },
  });

  console.log('✅ Seeded templates:', {
    saas: saasTemplate.name,
    product: productTemplate.name,
    service: serviceTemplate.name,
  });

  // Create default settings if they don't exist
  const settings = await prisma.settings.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      aiProvider: 'CLAUDE',
    },
  });

  console.log('✅ Created default settings');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Seeding failed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
