// Database Models

export interface Template {
  id: string; // UUID
  name: string;
  source_url: string; // Original URL analyzed
  schema: TemplateSchema; // JSONB - structure definition
  thumbnail_url: string; // Screenshot in Vercel Blob
  created_at: Date;
  updated_at: Date;
}

export interface TemplateSchema {
  sections: Section[];
  defaultStyles: StyleConfig;
}

export interface Section {
  id: string;
  type: 'hero' | 'features' | 'testimonials' | 'cta' | 'footer' | 'custom';
  label: string; // Display name
  slots: ContentSlot[];
  layout: 'single' | 'two-column' | 'three-column' | 'grid';
  // Enhanced layout metadata
  layoutMeta?: {
    display?: string;
    flexDirection?: string;
    gridTemplateColumns?: string;
    justifyContent?: string;
    alignItems?: string;
  };
  spacing?: {
    padding?: string;
    margin?: string;
    gap?: string;
  };
  background?: {
    color?: string;
    image?: string;
  };
}

export interface ContentSlot {
  id: string;
  type: 'text' | 'long-text' | 'rich-text' | 'image' | 'video' | 'link';
  label: string; // e.g., "Hero Headline"
  placeholder?: string;
  required: boolean;
  defaultValue?: string;
}

export interface StyleConfig {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  spacing?: {
    containerMaxWidth?: string;
    sectionPadding?: string;
  };
  typography?: {
    headingSize?: string;
    bodySize?: string;
    lineHeight?: string;
  };
  buttons?: {
    backgroundColor?: string;
    textColor?: string;
    borderRadius?: string;
    fontSize?: string;
    fontWeight?: string;
    paddingX?: string;
    paddingY?: string;
    hoverEffect?: 'darken' | 'lighten' | 'shadow' | 'scale';
  };
}

export interface Page {
  id: string; // UUID
  template_id: string; // FK to templates
  slug: string; // Unique URL slug
  title: string; // Page title for admin
  content: PageContent; // JSONB - user-filled content
  styles: StyleConfig; // User customizations
  status: 'draft' | 'published' | 'archived';
  domain_id?: string; // FK to domains (optional)
  created_at: Date;
  updated_at: Date;
  published_at?: Date;
}

export interface SectionLayoutSettings {
  mobile?: '1' | '2' | '3';
  tablet?: '1' | '2' | '3';
  desktop?: '1' | '2' | '3';
}

export interface PageContent {
  [sectionId: string]: {
    [slotId: string]: string | null | SectionLayoutSettings; // Content for each slot, with optional _layout settings
  };
}

export interface Domain {
  id: string;
  domain: string; // e.g., "lp.mysite.com"
  status: 'pending' | 'verified' | 'error';
  verification_token?: string;
  created_at: Date;
  verified_at?: Date;
}

export interface ClickEvent {
  id: string;
  page_id: string; // FK to pages
  clicked_at: Date;
  referrer?: string;
  user_agent: string;
}
