import { generateAIText } from '@/lib/ai';
import { TemplateSchema } from '@/types';
import { LayoutData } from '@/lib/scraper';

const SYSTEM_PROMPT = `You are an expert web designer and developer specializing in analyzing landing page layouts.

Your task is to analyze HTML, CSS, and computed layout data from landing pages to extract their structural patterns and create reusable, responsive templates.

Focus on:
1. Identifying major sections (hero, features, testimonials, CTA, footer, etc.)
2. Finding content slots (headlines, body text, images, videos, CTAs)
3. Understanding layout patterns (flex, grid, single/multi-column)
4. Capturing spacing, alignment, and visual hierarchy
5. Extracting color schemes, typography, and design tokens

Return ONLY valid JSON matching this exact TypeScript interface:

interface TemplateSchema {
  sections: Section[];
  defaultStyles: StyleConfig;
}

interface Section {
  id: string; // kebab-case unique id
  type: 'hero' | 'features' | 'testimonials' | 'cta' | 'footer' | 'custom';
  label: string; // Human-readable name
  slots: ContentSlot[];
  layout: 'single' | 'two-column' | 'three-column' | 'grid';
  // Enhanced layout metadata (optional)
  layoutMeta?: {
    display?: string; // 'flex' | 'grid' | 'block'
    flexDirection?: string; // 'row' | 'column'
    gridTemplateColumns?: string; // e.g., 'repeat(3, 1fr)'
    justifyContent?: string;
    alignItems?: string;
  };
  spacing?: {
    padding?: string; // e.g., '4rem 2rem'
    margin?: string;
    gap?: string; // gap between items
  };
  background?: {
    color?: string; // hex or rgb
    image?: string; // gradient or image url
  };
}

interface ContentSlot {
  id: string; // kebab-case unique id
  type: 'text' | 'long-text' | 'rich-text' | 'image' | 'video' | 'link';
  label: string; // Human-readable label for the form
  placeholder?: string;
  required: boolean;
  defaultValue?: string;
}

interface StyleConfig {
  colors: {
    primary: string; // hex color
    secondary: string; // hex color
    accent: string; // hex color
    background: string; // hex color
    text: string; // hex color
  };
  fonts: {
    heading: string; // font family name
    body: string; // font family name
  };
  spacing?: {
    containerMaxWidth?: string; // e.g., '1200px' or '80rem'
    sectionPadding?: string; // e.g., '4rem 2rem'
  };
  typography?: {
    headingSize?: string; // e.g., '3rem'
    bodySize?: string; // e.g., '1rem'
    lineHeight?: string; // e.g., '1.6'
  };
}

Guidelines:
- Create 2-5 sections maximum (keep it simple but capture the essence)
- Each section should have 2-8 content slots
- Use the layoutData to inform accurate layout extraction
- Capture display type (flex/grid) when sections use these layouts
- Include spacing values when they're significant to the design
- Extract dominant colors and use hex format
- Identify font families used for headings and body text
- Return ONLY the JSON, no explanation or markdown`;

const USER_PROMPT_TEMPLATE = `Analyze this landing page and create a template schema.

URL: {{URL}}
Page Title: {{TITLE}}

HTML (truncated to first 10000 chars):
{{HTML}}

CSS (truncated to first 5000 chars):
{{CSS}}

COMPUTED LAYOUT DATA:
{{LAYOUT_DATA}}

The layout data above shows computed styles and structural information for major sections.
Use this data to accurately capture the layout patterns, spacing, and visual design.

Generate a template schema that captures the essence of this landing page's structure.`;

/**
 * Analyze a landing page and generate a template schema using AI
 */
export async function analyzeLandingPage(
  html: string,
  css: string,
  url: string,
  title: string,
  layoutData: LayoutData
): Promise<TemplateSchema> {
  try {
    // Truncate HTML and CSS to avoid token limits
    const truncatedHtml = html.substring(0, 10000);
    const truncatedCss = css.substring(0, 5000);

    // Format layout data for AI
    const layoutDataString = JSON.stringify(layoutData, null, 2);

    // Build prompt
    const userPrompt = USER_PROMPT_TEMPLATE
      .replace('{{URL}}', url)
      .replace('{{TITLE}}', title)
      .replace('{{HTML}}', truncatedHtml)
      .replace('{{CSS}}', truncatedCss)
      .replace('{{LAYOUT_DATA}}', layoutDataString);

    // Call AI
    const response = await generateAIText(userPrompt, SYSTEM_PROMPT);

    // Parse JSON response
    let schema: TemplateSchema;
    try {
      // Try to extract JSON from response (in case AI adds markdown)
      const jsonMatch = response.content.match(/\{[\s\S]*\}/);
      const jsonString = jsonMatch ? jsonMatch[0] : response.content;
      schema = JSON.parse(jsonString);
    } catch {
      console.error('Failed to parse AI response:', response.content);
      throw new Error('AI returned invalid JSON');
    }

    // Validate schema has required fields
    if (!schema.sections || !Array.isArray(schema.sections)) {
      throw new Error('Invalid schema: missing sections array');
    }

    if (!schema.defaultStyles) {
      throw new Error('Invalid schema: missing defaultStyles');
    }

    return schema;
  } catch (error) {
    console.error('Error analyzing landing page:', error);
    throw error;
  }
}

/**
 * Create a fallback template schema when AI analysis fails
 */
export function createFallbackSchema(): TemplateSchema {
  return {
    sections: [
      {
        id: 'hero',
        type: 'hero',
        label: 'Hero Section',
        layout: 'single',
        slots: [
          {
            id: 'headline',
            type: 'text',
            label: 'Main Headline',
            placeholder: 'Enter your headline',
            required: true,
          },
          {
            id: 'subheadline',
            type: 'long-text',
            label: 'Subheadline',
            placeholder: 'Enter supporting text',
            required: false,
          },
          {
            id: 'hero-image',
            type: 'image',
            label: 'Hero Image',
            required: false,
          },
          {
            id: 'cta-text',
            type: 'text',
            label: 'Call to Action Button',
            placeholder: 'Get Started',
            required: true,
          },
          {
            id: 'cta-link',
            type: 'link',
            label: 'CTA Link URL',
            placeholder: 'https://example.com',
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
  };
}
