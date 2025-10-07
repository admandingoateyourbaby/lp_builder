'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PageForm } from '@/components/pages/page-form';
import { PagePreview } from '@/components/pages/page-preview';
import { Template, TemplateSchema, PageContent } from '@/types';

function NewPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const templateId = searchParams.get('template');

  const [template, setTemplate] = useState<Template | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [content, setContent] = useState<PageContent>({});

  useEffect(() => {
    if (!templateId) {
      setError('No template selected');
      setLoading(false);
      return;
    }

    fetchTemplate(templateId);
  }, [templateId]);

  const fetchTemplate = async (id: string) => {
    try {
      const response = await fetch(`/api/templates/${id}`);
      if (!response.ok) throw new Error('Failed to fetch template');

      const data = await response.json();
      setTemplate(data);

      // Initialize empty content for all sections
      const initialContent: PageContent = {};
      const schema = data.schema as TemplateSchema;
      schema.sections.forEach((section) => {
        initialContent[section.id] = {};
        section.slots.forEach((slot) => {
          initialContent[section.id][slot.id] = slot.defaultValue || '';
        });
      });
      setContent(initialContent);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (pageTitle: string) => {
    return pageTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  };

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    if (!slug || slug === generateSlug(title)) {
      setSlug(generateSlug(newTitle));
    }
  };

  const handleSaveDraft = async () => {
    console.log('Save draft:', { title, slug, content });
    // TODO: Implement save draft API
  };

  const handlePublish = async () => {
    console.log('Publish:', { title, slug, content });
    // TODO: Implement publish API
  };

  if (loading) {
    return (
      <div className="container mx-auto py-10">
        <p>Loading template...</p>
      </div>
    );
  }

  if (error || !template) {
    return (
      <div className="container mx-auto py-10">
        <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-md mb-6">
          {error || 'Template not found'}
        </div>
        <Button onClick={() => router.push('/admin/templates')}>
          Back to Templates
        </Button>
      </div>
    );
  }

  const schema = template.schema as TemplateSchema;

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="border-b bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex-1 max-w-md space-y-2">
            <div>
              <Label htmlFor="title">Page Title</Label>
              <Input
                id="title"
                placeholder="My Landing Page"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="slug">URL Slug</Label>
              <Input
                id="slug"
                placeholder="my-landing-page"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
              />
              <p className="text-xs text-muted-foreground mt-1">
                {process.env.NEXT_PUBLIC_APP_URL || 'https://yoursite.com'}/{slug || 'your-slug'}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleSaveDraft}>
              Save Draft
            </Button>
            <Button onClick={handlePublish}>
              Publish
            </Button>
          </div>
        </div>
      </div>

      {/* Split Screen Editor */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Form */}
        <div className="w-2/5 overflow-y-auto p-6 border-r bg-gray-50">
          <div className="mb-4">
            <h2 className="text-2xl font-bold">Edit Content</h2>
            <p className="text-sm text-muted-foreground">
              Template: {template.name}
            </p>
          </div>
          <PageForm
            schema={schema}
            content={content}
            onChange={setContent}
          />
        </div>

        {/* Right: Preview */}
        <div className="flex-1 overflow-y-auto bg-white">
          <div className="sticky top-0 bg-white border-b px-4 py-2 z-10">
            <p className="text-sm text-muted-foreground">Live Preview</p>
          </div>
          <PagePreview
            schema={schema}
            content={content}
            styles={schema.defaultStyles}
          />
        </div>
      </div>
    </div>
  );
}

export default function NewPage() {
  return (
    <Suspense fallback={<div className="container mx-auto py-10">Loading...</div>}>
      <NewPageContent />
    </Suspense>
  );
}
