# Product Requirements Document: Landing Page Builder

## 1. Product Overview

A fast, form-based landing page builder that allows marketers to rapidly create and test landing page concepts without dealing with WYSIWYG editors. The system enables users to extract templates from existing landing pages and populate them with custom content through a simple form interface.

**Target Users:** Solo entrepreneurs, marketers, and growth teams who need to quickly test landing page concepts and messaging.

**Core Value Proposition:** Build landing pages 10x faster than traditional builders by eliminating drag-and-drop complexity in favor of smart templates and form-based editing.

---

## 2. Goals & Non-Goals

### Goals
- Enable creation of a landing page in under 10 minutes
- Extract reusable templates from any landing page URL
- Provide real-time preview during editing
- Support custom domains and subdomains for published pages
- Track basic page metrics (link clicks to sales page)

### Non-Goals (v1)
- Pixel-perfect recreation of template sources
- Lead capture forms or CRM integrations
- A/B testing capabilities
- Advanced analytics beyond link clicks
- Collaborative editing or team features
- Custom code injection
- E-commerce functionality

---

## 3. Features Breakdown

### 3.1 Template Maker

**Description:** Analyzes a landing page URL and creates a reusable template that captures the layout structure and design patterns.

**User Flow:**
1. User navigates to `/admin/templates/new`
2. User enters URL of landing page to analyze
3. System scrapes page and analyzes structure (takes 30-60 seconds)
4. System presents extracted template preview with identified sections
5. User can name the template and save it to library
6. Template is now available for creating new pages

**Functional Requirements:**
- Accept any public URL
- Scrape HTML, CSS, and capture screenshot using Puppeteer
- Use Claude API to analyze page structure and identify:
  - Semantic sections (hero, features, testimonials, CTA, footer, etc.)
  - Content slots within each section (headlines, body text, images, videos, CTAs)
  - Layout patterns (single column, two column, grid, etc.)
  - Color scheme (primary, secondary, accent, background)
  - Typography (heading and body font styles)
- Generate template schema (JSON) with:
  - Section definitions
  - Content slot types and labels
  - Styling defaults
  - Layout configuration
- Save template to database with thumbnail preview
- Handle errors gracefully (invalid URLs, timeout, inaccessible pages)

**Technical Notes:**
- Background job for template extraction (can take 30-60s)
- Store screenshot in Vercel Blob
- Template schema stored as JSONB in Postgres

**Success Metrics:**
- 80%+ of submitted URLs successfully generate usable templates
- Templates accurately identify 90%+ of major sections

---

### 3.2 Landing Page Maker

**Description:** Form-based editor that allows users to create landing pages by selecting a template and filling in content slots.

**User Flow:**
1. User navigates to `/admin/pages/new`
2. User selects template from gallery
3. System presents split-screen interface:
   - Left: Form with all content slots organized by section
   - Right: Live preview pane showing rendered page
4. User fills in content:
   - Text fields for headlines, body copy, CTA text
   - Image uploads for hero images, logos, icons
   - Video URL inputs for embedded videos
   - Link URLs for CTAs and buttons
5. User customizes styling (optional):
   - Color palette picker (primary, secondary, accent)
   - Font selection for headings and body
6. User sets page slug/URL
7. User saves as draft or publishes
8. Published pages are immediately live

**Functional Requirements:**

**Content Management:**
- Dynamic form generation based on template schema
- Organize form fields by section for clarity
- Label each field clearly (e.g., "Hero Headline", "Feature 1 Title")
- Support field types:
  - Short text (single line)
  - Long text (multi-line textarea)
  - Image upload (with preview)
  - Video URL (YouTube, Vimeo embed support)
  - Link URL
  - Rich text (basic formatting: bold, italic, links)
- Image uploads to Vercel Blob with automatic optimization
- Video URL validation and embed code generation

**Live Preview:**
- Real-time preview as user types (debounced)
- Preview pane shows actual rendered page
- Preview updates within 500ms of user input
- Responsive preview toggle (desktop/tablet/mobile views)
- Preview uses actual production rendering code

**Styling Customization:**
- Color picker for primary, secondary, and accent colors
- Font selection from curated list of web-safe fonts
- Apply styling changes across entire page
- Preview styling changes in real-time

**Page Configuration:**
- Set page slug (e.g., `my-landing-page` → `yourdomain.com/my-landing-page`)
- Slug validation (unique, URL-safe)
- Page status: Draft or Published
- Auto-save drafts every 30 seconds

**Technical Notes:**
- Split-screen layout: 40% form, 60% preview
- Use React Server Components for preview rendering
- Debounce preview updates (300ms)
- Optimistic UI updates for better UX
- Store page content as JSONB in Postgres

**Success Metrics:**
- Average time to create page: < 10 minutes
- Preview updates render in < 500ms
- Zero data loss with auto-save

---

### 3.3 Admin Interface

**Description:** Dashboard for managing templates and landing pages.

#### 3.3.1 Templates Library (`/admin/templates`)

**Features:**
- Grid view of all templates with thumbnails
- Template cards show:
  - Thumbnail screenshot
  - Template name
  - Number of pages using template
  - Created date
- Actions:
  - Create new template (from URL)
  - View template details
  - Delete template (with confirmation)
- Search/filter templates by name

#### 3.3.2 Pages Dashboard (`/admin/pages`)

**Features:**
- Table view of all landing pages
- Columns:
  - Thumbnail preview
  - Page name/title
  - Slug/URL
  - Status (Draft, Published, Archived)
  - Template used
  - Last updated
  - Actions (Edit, Preview, Archive, Delete)
- Filter by status (All, Draft, Published, Archived)
- Search by page name or slug
- Sort by created date, updated date, name
- Bulk actions: Archive, Delete (with confirmation)

**Actions:**
- Create new page
- Edit page (navigate to page maker)
- Full-page preview (opens in new tab)
- Archive page (removes from published but keeps in database)
- Delete page (permanent, with confirmation)
- Copy page (duplicate with new slug)

**Technical Notes:**
- Pagination (20 pages per page)
- Use Next.js App Router with Server Components
- shadcn/ui components for tables, modals, buttons

---

### 3.4 Public Page Rendering

**Description:** Fast, SEO-friendly rendering of published landing pages.

**Functional Requirements:**
- Pages accessible at `/{slug}`
- Server-side rendering for performance and SEO
- Click tracking on all CTA links
- Responsive design (mobile-first)
- Fast page loads (< 2s)

**Click Tracking:**
- Track when users click CTA links to sales page
- Store click events with:
  - Page ID
  - Timestamp
  - Referrer (if available)
  - User agent (for device detection)
- Display click count in admin dashboard

**Technical Notes:**
- Use Next.js Dynamic Routes: `app/[slug]/page.tsx`
- Static generation where possible
- Revalidate on publish
- Client-side click tracking with API route

---

### 3.5 Domain Management

**Description:** Configure custom domains and subdomains for published pages.

**User Flow:**
1. User navigates to `/admin/settings/domains`
2. User adds custom domain (e.g., `landingpage.mysite.com`)
3. System provides DNS configuration instructions
4. User configures DNS records
5. System verifies domain
6. User can assign pages to domains

**Functional Requirements:**
- Add custom domains
- Verify domain ownership via DNS
- SSL certificate provisioning (automatic via Vercel)
- Assign specific pages to specific domains
- Domain status indicators (pending, verified, error)

**Technical Notes:**
- Use Vercel Domains API
- Support for:
  - Subdomains (e.g., `lp.mysite.com`)
  - Apex domains (e.g., `mylandingpage.com`)
- Automatic HTTPS

---

## 4. Technical Architecture

### 4.1 Tech Stack

**Framework:**
- Next.js 14+ (App Router)
- React 18+
- TypeScript

**Database:**
- Vercel Postgres (managed PostgreSQL)

**Storage:**
- Vercel Blob (for images and template screenshots)

**Styling:**
- Tailwind CSS
- shadcn/ui components

**Key Libraries:**
- Puppeteer (template extraction)
- Anthropic Claude API (page analysis)
- Zod (validation)
- React Hook Form (forms)
- Uploadthing or Vercel Blob upload helpers

**Deployment:**
- Vercel (automatic deployments)

### 4.2 Data Models

```typescript
// Templates table
interface Template {
  id: string; // UUID
  name: string;
  source_url: string; // Original URL analyzed
  schema: TemplateSchema; // JSONB - structure definition
  thumbnail_url: string; // Screenshot in Vercel Blob
  created_at: Date;
  updated_at: Date;
}

interface TemplateSchema {
  sections: Section[];
  defaultStyles: StyleConfig;
}

interface Section {
  id: string;
  type: 'hero' | 'features' | 'testimonials' | 'cta' | 'footer' | 'custom';
  label: string; // Display name
  slots: ContentSlot[];
  layout: 'single' | 'two-column' | 'three-column' | 'grid';
}

interface ContentSlot {
  id: string;
  type: 'text' | 'long-text' | 'rich-text' | 'image' | 'video' | 'link';
  label: string; // e.g., "Hero Headline"
  placeholder?: string;
  required: boolean;
  defaultValue?: string;
}

interface StyleConfig {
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
}

// Pages table
interface Page {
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

interface PageContent {
  [sectionId: string]: {
    [slotId: string]: string | null; // Content for each slot
  };
}

// Domains table
interface Domain {
  id: string;
  domain: string; // e.g., "lp.mysite.com"
  status: 'pending' | 'verified' | 'error';
  verification_token?: string;
  created_at: Date;
  verified_at?: Date;
}

// Click tracking table
interface ClickEvent {
  id: string;
  page_id: string; // FK to pages
  clicked_at: Date;
  referrer?: string;
  user_agent: string;
}
```

### 4.3 Database Schema (Postgres)

```sql
CREATE TABLE templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  source_url TEXT NOT NULL,
  schema JSONB NOT NULL,
  thumbnail_url TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id UUID REFERENCES templates(id) ON DELETE RESTRICT,
  slug VARCHAR(255) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  content JSONB NOT NULL,
  styles JSONB NOT NULL,
  status VARCHAR(20) DEFAULT 'draft',
  domain_id UUID REFERENCES domains(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  published_at TIMESTAMP
);

CREATE INDEX idx_pages_status ON pages(status);
CREATE INDEX idx_pages_slug ON pages(slug);

CREATE TABLE domains (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  domain VARCHAR(255) UNIQUE NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  verification_token VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  verified_at TIMESTAMP
);

CREATE TABLE click_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id UUID REFERENCES pages(id) ON DELETE CASCADE,
  clicked_at TIMESTAMP DEFAULT NOW(),
  referrer TEXT,
  user_agent TEXT
);

CREATE INDEX idx_click_events_page_id ON click_events(page_id);
CREATE INDEX idx_click_events_clicked_at ON click_events(clicked_at);
```

---

## 5. API Routes

### Template Extraction
- `POST /api/templates/extract` - Submit URL for template extraction
- `GET /api/templates/[id]/status` - Check extraction job status
- `GET /api/templates` - List all templates
- `DELETE /api/templates/[id]` - Delete template

### Pages
- `GET /api/pages` - List all pages (with filters)
- `POST /api/pages` - Create new page
- `GET /api/pages/[id]` - Get page details
- `PATCH /api/pages/[id]` - Update page
- `DELETE /api/pages/[id]` - Delete page
- `POST /api/pages/[id]/publish` - Publish page
- `POST /api/pages/[id]/duplicate` - Duplicate page

### Click Tracking
- `POST /api/track/click` - Record click event
- `GET /api/pages/[id]/analytics` - Get click stats for page

### Domains
- `GET /api/domains` - List domains
- `POST /api/domains` - Add domain
- `POST /api/domains/[id]/verify` - Verify domain
- `DELETE /api/domains/[id]` - Remove domain

---

## 6. User Flows

### Flow 1: Create Template from URL

```
1. User clicks "New Template" in /admin/templates
2. Modal opens with URL input
3. User pastes landing page URL
4. User clicks "Analyze"
5. Loading state (30-60s)
   - Show progress: "Fetching page...", "Analyzing structure...", "Generating template..."
6. Success: Preview of extracted template shown
7. User enters template name
8. User clicks "Save Template"
9. Redirect to /admin/templates (new template visible)
```

### Flow 2: Create Landing Page

```
1. User clicks "New Page" in /admin/pages
2. Template gallery modal opens
3. User selects template
4. Page maker loads with split screen
5. User fills in form fields:
   - Types headline text (preview updates)
   - Uploads hero image (preview updates)
   - Enters CTA link URL
   - Continues for all sections
6. User customizes colors via color picker
7. User selects fonts from dropdown
8. User enters page slug
9. User clicks "Publish"
10. Confirmation modal: "Page published at [URL]"
11. Redirect to /admin/pages
```

### Flow 3: Edit Published Page

```
1. User finds page in /admin/pages table
2. User clicks "Edit" action
3. Page maker loads with existing content
4. User makes changes (preview updates in real-time)
5. Changes auto-save as draft
6. User clicks "Publish" to update live page
7. Page revalidated and changes go live
```

### Flow 4: Configure Custom Domain

```
1. User navigates to /admin/settings/domains
2. User clicks "Add Domain"
3. User enters domain (e.g., "landing.mysite.com")
4. System displays DNS instructions:
   - "Add CNAME record: landing → cname.vercel-dns.com"
5. User configures DNS at registrar
6. User clicks "Verify Domain"
7. System checks DNS (may take a few minutes)
8. Status updates to "Verified" with green indicator
9. User can now assign pages to this domain
```

---

## 7. MVP Scope (Version 1)

**Must Have:**
- Template extraction from URL
- At least 3 pre-built templates (hero+CTA, features grid, testimonials)
- Form-based page editor with live preview
- Color and font customization
- Page publishing with slugs
- Admin dashboard (templates and pages)
- Click tracking on CTA links
- Basic responsive design

**Nice to Have (v1):**
- Custom domain support (can defer to v1.1)
- Image optimization
- Template search/filter
- Page duplication

**Future Versions:**
- OG meta tags and social previews (v1.1)
- Custom domain management (v1.1 if deferred)
- Lead capture forms (v2)
- A/B testing (v2)
- Email integrations (v2)
- Analytics dashboard (v2)
- Multi-user/teams (v3)

---

## 8. Success Metrics

**Template Extraction:**
- Successful extraction rate: > 80%
- Average extraction time: < 60 seconds

**Page Creation:**
- Average time to create page: < 10 minutes
- Page creation completion rate: > 90%

**Performance:**
- Page load time: < 2 seconds
- Preview update latency: < 500ms
- Auto-save reliability: 99.9%

**Usage:**
- Pages created per user per week: 3+
- Templates created per user: 2+
- Published pages vs drafts ratio: > 50%

---

## 9. Development Phases

### Phase 1: Foundation (Week 1-2)
- Set up Next.js project with TypeScript
- Configure Tailwind CSS and shadcn/ui
- Set up Vercel Postgres database
- Create database schema and migrations
- Set up Vercel Blob for image storage
- Build basic admin layout and navigation

### Phase 2: Template Maker (Week 3-4)
- Implement Puppeteer scraping
- Integrate Claude API for page analysis
- Build template schema generation
- Create template creation UI
- Build template library view
- Create 3 pre-built starter templates

### Phase 3: Page Maker (Week 5-6)
- Build dynamic form generator from template schema
- Implement live preview pane
- Build image upload functionality
- Create color and font customization UI
- Implement auto-save
- Build publish workflow

### Phase 4: Admin & Publishing (Week 7-8)
- Build pages dashboard
- Implement page status management
- Build public page rendering
- Implement click tracking
- Create analytics display
- Build responsive layouts for published pages

### Phase 5: Polish & Testing (Week 9-10)
- End-to-end testing
- Performance optimization
- Bug fixes
- Documentation
- Deploy to production

### Phase 6: Custom Domains (Week 11-12)
- Implement domain management UI
- Integrate Vercel Domains API
- Build domain verification flow
- Test SSL provisioning
- Documentation for DNS setup

---

## 10. Technical Risks & Mitigations

**Risk 1: Template Extraction Quality**
- **Issue:** AI may not accurately identify page structure
- **Mitigation:**
  - Provide manual override/editing of extracted templates
  - Build library of pre-built templates as fallback
  - Iterate on Claude prompts with real-world examples

**Risk 2: Preview Performance**
- **Issue:** Real-time preview may be slow with complex pages
- **Mitigation:**
  - Debounce updates (300-500ms)
  - Use React Server Components for efficient rendering
  - Optimize image loading in preview
  - Consider preview caching strategy

**Risk 3: Image Storage Costs**
- **Issue:** User-uploaded images could get expensive
- **Mitigation:**
  - Implement file size limits (5MB per image)
  - Automatic image optimization/compression
  - Monitor Vercel Blob usage
  - Consider image CDN if costs rise

**Risk 4: Domain Configuration Complexity**
- **Issue:** Users may struggle with DNS configuration
- **Mitigation:**
  - Clear, step-by-step instructions with screenshots
  - Automatic domain verification checks
  - Support documentation
  - Consider white-label subdomain option (e.g., `mypage.lpbuilder.com`)

---

## 11. Open Questions

1. **Authentication:** How will users log in? (NextAuth, Clerk, custom?)
2. **Pricing model:** Free tier? Per-page pricing? Subscription?
3. **Rate limiting:** Limits on template extractions or page publishes?
4. **Template sharing:** Can users share templates with others?
5. **Version history:** Should we track page edit history?
6. **Template updates:** What happens to pages if their template is deleted?

---

## 12. Future Enhancements (Post-MVP)

- **OG Meta Tags & Social Previews** - Custom meta descriptions, titles, OG images
- **Advanced Analytics** - Heatmaps, scroll depth, time on page
- **A/B Testing** - Create variants and split traffic
- **Lead Capture Forms** - Form builder with email integrations
- **Custom Code Injection** - Advanced users can add custom HTML/CSS/JS
- **Template Marketplace** - Users can publish and sell templates
- **Multi-language Support** - Create pages in different languages
- **Collaborative Editing** - Team features, commenting, approval workflows
- **Integration Library** - Connect to email providers, CRMs, analytics tools
- **Mobile App** - Native mobile app for quick edits on the go

---

## Appendix A: Example Template Schema

```json
{
  "id": "hero-features-cta",
  "name": "Hero with Features and CTA",
  "sections": [
    {
      "id": "hero",
      "type": "hero",
      "label": "Hero Section",
      "layout": "single",
      "slots": [
        {
          "id": "headline",
          "type": "text",
          "label": "Main Headline",
          "placeholder": "Your Amazing Product",
          "required": true
        },
        {
          "id": "subheadline",
          "type": "long-text",
          "label": "Subheadline",
          "placeholder": "A brief description of what you offer",
          "required": false
        },
        {
          "id": "hero_image",
          "type": "image",
          "label": "Hero Image",
          "required": true
        },
        {
          "id": "cta_text",
          "type": "text",
          "label": "Call to Action Button Text",
          "placeholder": "Get Started",
          "required": true
        },
        {
          "id": "cta_link",
          "type": "link",
          "label": "Call to Action URL",
          "placeholder": "https://yoursite.com/signup",
          "required": true
        }
      ]
    },
    {
      "id": "features",
      "type": "features",
      "label": "Features Section",
      "layout": "three-column",
      "slots": [
        {
          "id": "features_headline",
          "type": "text",
          "label": "Features Section Headline",
          "placeholder": "Why Choose Us",
          "required": false
        },
        {
          "id": "feature_1_icon",
          "type": "image",
          "label": "Feature 1 Icon",
          "required": false
        },
        {
          "id": "feature_1_title",
          "type": "text",
          "label": "Feature 1 Title",
          "placeholder": "Fast",
          "required": true
        },
        {
          "id": "feature_1_description",
          "type": "long-text",
          "label": "Feature 1 Description",
          "placeholder": "Lightning fast performance",
          "required": true
        },
        {
          "id": "feature_2_icon",
          "type": "image",
          "label": "Feature 2 Icon",
          "required": false
        },
        {
          "id": "feature_2_title",
          "type": "text",
          "label": "Feature 2 Title",
          "required": true
        },
        {
          "id": "feature_2_description",
          "type": "long-text",
          "label": "Feature 2 Description",
          "required": true
        },
        {
          "id": "feature_3_icon",
          "type": "image",
          "label": "Feature 3 Icon",
          "required": false
        },
        {
          "id": "feature_3_title",
          "type": "text",
          "label": "Feature 3 Title",
          "required": true
        },
        {
          "id": "feature_3_description",
          "type": "long-text",
          "label": "Feature 3 Description",
          "required": true
        }
      ]
    },
    {
      "id": "final_cta",
      "type": "cta",
      "label": "Final Call to Action",
      "layout": "single",
      "slots": [
        {
          "id": "cta_headline",
          "type": "text",
          "label": "CTA Headline",
          "placeholder": "Ready to get started?",
          "required": true
        },
        {
          "id": "cta_button_text",
          "type": "text",
          "label": "Button Text",
          "placeholder": "Sign Up Now",
          "required": true
        },
        {
          "id": "cta_button_link",
          "type": "link",
          "label": "Button URL",
          "placeholder": "https://yoursite.com/signup",
          "required": true
        }
      ]
    }
  ],
  "defaultStyles": {
    "colors": {
      "primary": "#3B82F6",
      "secondary": "#1E40AF",
      "accent": "#F59E0B",
      "background": "#FFFFFF",
      "text": "#1F2937"
    },
    "fonts": {
      "heading": "Inter",
      "body": "Inter"
    }
  }
}
```
