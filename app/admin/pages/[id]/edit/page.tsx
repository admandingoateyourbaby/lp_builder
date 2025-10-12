'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PageForm } from '@/components/pages/page-form';
import { PagePreview } from '@/components/pages/page-preview';
import { StyleEditor } from '@/components/pages/style-editor';
import { Template, TemplateSchema, PageContent, StyleConfig } from '@/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ViewportSelector, getViewportWidth, Viewport } from '@/components/pages/viewport-selector';
import { AdminNav } from '@/components/admin-nav';

function EditPageContent() {
  const params = useParams();
  const router = useRouter();
  const pageId = params.id as string;

  const [template, setTemplate] = useState<Template | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [content, setContent] = useState<PageContent>({});
  const [customStyles, setCustomStyles] = useState<StyleConfig | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const [autoSaving, setAutoSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  useEffect(() => {
    fetchPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageId]);

  // Auto-save with debounce
  useEffect(() => {
    // Skip auto-save on initial load
    if (!template) return;

    // Mark as having unsaved changes
    setHasUnsavedChanges(true);

    // Debounce auto-save
    const timeoutId = setTimeout(async () => {
      if (!title || !slug) return; // Skip if required fields are missing

      setAutoSaving(true);
      try {
        const response = await fetch(`/api/pages/${pageId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title,
            slug,
            content,
            styles: customStyles,
            status: 'DRAFT',
          }),
        });

        if (response.ok) {
          setLastSaved(new Date());
          setHasUnsavedChanges(false);
        }
      } catch (err) {
        console.error('Auto-save failed:', err);
      } finally {
        setAutoSaving(false);
      }
    }, 2000); // 2 second debounce

    return () => clearTimeout(timeoutId);
  }, [title, slug, content, customStyles, pageId, template]);

  const fetchPage = async () => {
    try {
      const response = await fetch(`/api/pages/${pageId}`);
      if (!response.ok) throw new Error('Failed to fetch page');

      const page = await response.json();

      setTitle(page.title);
      setSlug(page.slug);
      setContent(page.content);
      setCustomStyles(page.styles);

      // Fetch template to get schema
      const templateResponse = await fetch(`/api/templates/${page.templateId}`);
      if (!templateResponse.ok) throw new Error('Failed to fetch template');

      const templateData = await templateResponse.json();
      setTemplate(templateData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
  };

  const handleSaveDraft = async () => {
    if (!title || !slug) {
      setSaveError('Please provide both title and slug');
      return;
    }

    setSaving(true);
    setSaveError('');

    try {
      const response = await fetch(`/api/pages/${pageId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          slug,
          content,
          styles: customStyles,
          status: 'DRAFT',
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to save draft');
      }

      setLastSaved(new Date());
      setHasUnsavedChanges(false);
      setSaveError('Draft saved successfully');
      setTimeout(() => {
        setSaveError('');
      }, 3000);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!title || !slug) {
      setSaveError('Please provide both title and slug');
      return;
    }

    setSaving(true);
    setSaveError('');

    try {
      const response = await fetch(`/api/pages/${pageId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          slug,
          content,
          styles: customStyles,
          status: 'PUBLISHED',
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to publish page');
      }

      // Redirect to the published page
      router.push(`/${slug}`);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <>
        <AdminNav />
        <div className="container mx-auto py-10">
          <p>Loading page...</p>
        </div>
      </>
    );
  }

  if (error || !template) {
    return (
      <>
        <AdminNav />
        <div className="container mx-auto py-10">
          <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-md mb-6">
            {error || 'Page not found'}
          </div>
          <Button onClick={() => router.push('/admin/pages')}>
            Back to Pages
          </Button>
        </div>
      </>
    );
  }

  const schema = template.schema as TemplateSchema;

  return (
    <>
      <AdminNav />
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
          <div className="flex flex-col items-end gap-2">
            {/* Auto-save status */}
            <div className="text-sm text-muted-foreground">
              {autoSaving ? (
                <span className="flex items-center gap-2">
                  <span className="inline-block w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                  Saving...
                </span>
              ) : hasUnsavedChanges ? (
                <span className="text-orange-600">Unsaved changes</span>
              ) : lastSaved ? (
                <span className="text-green-600">
                  Saved {lastSaved.toLocaleTimeString()}
                </span>
              ) : null}
            </div>
            {saveError && (
              <p className={`text-sm ${saveError.includes('success') || saveError.includes('saved') ? 'text-green-600' : 'text-destructive'}`}>
                {saveError}
              </p>
            )}
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleSaveDraft} disabled={saving}>
                {saving ? 'Saving...' : 'Save Draft'}
              </Button>
              <Button onClick={handlePublish} disabled={saving}>
                {saving ? 'Publishing...' : 'Publish'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Split Screen Editor */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Form */}
        <div className="w-2/5 overflow-y-auto border-r bg-gray-50">
          <div className="p-6 pb-0">
            <h2 className="text-2xl font-bold">Edit Page</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Template: {template.name}
            </p>
          </div>
          <Tabs defaultValue="content" className="w-full">
            <TabsList className="mx-6 mb-4">
              <TabsTrigger value="content">Content</TabsTrigger>
              <TabsTrigger value="style">Style</TabsTrigger>
            </TabsList>
            <TabsContent value="content" className="px-6 pb-6">
              <PageForm
                schema={schema}
                content={content}
                onChange={setContent}
              />
            </TabsContent>
            <TabsContent value="style" className="px-6 pb-6">
              {customStyles && (
                <StyleEditor
                  styles={customStyles}
                  onChange={setCustomStyles}
                />
              )}
            </TabsContent>
          </Tabs>
        </div>

        {/* Right: Preview */}
        <div className="flex-1 overflow-y-auto bg-gray-100">
          <div className="sticky top-0 bg-white border-b px-4 py-2 z-10 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Live Preview</p>
            <ViewportSelector viewport={viewport} onChange={setViewport} />
          </div>
          <div className="flex justify-center p-4">
            <div
              className="bg-white shadow-lg transition-all duration-300"
              style={{
                width: getViewportWidth(viewport),
                minHeight: '100vh',
              }}
            >
              <PagePreview
                schema={schema}
                content={content}
                styles={customStyles || schema.defaultStyles}
              />
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

export default function EditPage() {
  return (
    <Suspense fallback={<div className="container mx-auto py-10">Loading...</div>}>
      <EditPageContent />
    </Suspense>
  );
}
