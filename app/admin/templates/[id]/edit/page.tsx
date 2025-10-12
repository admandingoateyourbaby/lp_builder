'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AdminNav } from '@/components/admin-nav';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface EditTemplatePageProps {
  params: Promise<{ id: string }>;
}

export default function EditTemplatePage({ params }: EditTemplatePageProps) {
  const resolvedParams = use(params);
  const templateId = resolvedParams.id;
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form fields
  const [name, setName] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [schemaJson, setSchemaJson] = useState('');
  const [schemaError, setSchemaError] = useState('');

  useEffect(() => {
    fetchTemplate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [templateId]);

  const fetchTemplate = async () => {
    try {
      const response = await fetch(`/api/templates/${templateId}`);
      if (!response.ok) {
        if (response.status === 404) {
          setError('Template not found');
          return;
        }
        throw new Error('Failed to fetch template');
      }

      const template = await response.json();
      setName(template.name);
      setSourceUrl(template.sourceUrl);
      setThumbnailUrl(template.thumbnailUrl);
      setSchemaJson(JSON.stringify(template.schema, null, 2));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load template');
    } finally {
      setLoading(false);
    }
  };

  const validateSchema = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);

      // Basic validation of schema structure
      if (!parsed.sections || !Array.isArray(parsed.sections)) {
        setSchemaError('Schema must have a "sections" array');
        return false;
      }

      if (!parsed.defaultStyles || typeof parsed.defaultStyles !== 'object') {
        setSchemaError('Schema must have a "defaultStyles" object');
        return false;
      }

      setSchemaError('');
      return true;
    } catch (e) {
      setSchemaError('Invalid JSON: ' + (e instanceof Error ? e.message : 'Parse error'));
      return false;
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validate required fields
    if (!name.trim()) {
      setError('Template name is required');
      return;
    }

    if (!sourceUrl.trim()) {
      setError('Source URL is required');
      return;
    }

    if (!thumbnailUrl.trim()) {
      setError('Thumbnail URL is required');
      return;
    }

    // Validate schema JSON
    if (!validateSchema(schemaJson)) {
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`/api/templates/${templateId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          sourceUrl,
          thumbnailUrl,
          schema: JSON.parse(schemaJson),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to update template');
      }

      setSuccess('Template updated successfully');

      // Redirect after a short delay
      setTimeout(() => {
        router.push('/admin/templates');
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update template');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('⚠️ WARNING: Deleting this template will also delete ALL pages created from it.\n\nThis action cannot be undone. Are you sure you want to continue?')) {
      return;
    }

    setDeleting(true);
    setError('');

    try {
      const response = await fetch(`/api/templates/${templateId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to delete template');
      }

      router.push('/admin/templates');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete template');
      setDeleting(false);
    }
  };

  const formatSchema = () => {
    try {
      const parsed = JSON.parse(schemaJson);
      setSchemaJson(JSON.stringify(parsed, null, 2));
      setSchemaError('');
    } catch {
      setSchemaError('Cannot format invalid JSON');
    }
  };

  if (loading) {
    return (
      <>
        <AdminNav />
        <div className="container mx-auto py-10">
          <p>Loading template...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <AdminNav />
      <div className="container mx-auto py-10 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold">Edit Template</h1>
            <p className="text-muted-foreground mt-2">
              Modify template settings and schema
            </p>
          </div>
          <Link href="/admin/templates">
            <Button variant="outline">Cancel</Button>
          </Link>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="mb-6 bg-green-50 border-green-200">
            <AlertDescription className="text-green-800">{success}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>
                Update the template name and source details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Template Name *</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., SaaS Landing Page"
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="sourceUrl">Source URL *</Label>
                <Input
                  id="sourceUrl"
                  type="url"
                  value={sourceUrl}
                  onChange={(e) => setSourceUrl(e.target.value)}
                  placeholder="https://example.com/landing-page"
                  required
                  className="mt-1"
                />
                <p className="text-sm text-muted-foreground mt-1">
                  The original URL this template was created from
                </p>
              </div>

              <div>
                <Label htmlFor="thumbnailUrl">Thumbnail URL *</Label>
                <Input
                  id="thumbnailUrl"
                  type="url"
                  value={thumbnailUrl}
                  onChange={(e) => setThumbnailUrl(e.target.value)}
                  placeholder="https://example.com/thumbnail.png"
                  required
                  className="mt-1"
                />
                <p className="text-sm text-muted-foreground mt-1">
                  Preview image for the template
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Schema Editor */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Template Schema</CardTitle>
                  <CardDescription>
                    Edit the JSON structure that defines sections and content slots
                  </CardDescription>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={formatSchema}
                >
                  Format JSON
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                value={schemaJson}
                onChange={(e) => {
                  setSchemaJson(e.target.value);
                  setSchemaError('');
                }}
                onBlur={() => validateSchema(schemaJson)}
                className="font-mono text-sm min-h-[400px]"
                placeholder='{"sections": [...], "defaultStyles": {...}}'
              />
              {schemaError && (
                <p className="text-sm text-red-600 mt-2">{schemaError}</p>
              )}
              <p className="text-sm text-muted-foreground mt-2">
                Advanced: Modify sections, slots, and default styles in JSON format
              </p>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex items-center justify-between">
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting || saving}
            >
              {deleting ? 'Deleting...' : 'Delete Template'}
            </Button>

            <div className="flex gap-3">
              <Link href="/admin/templates">
                <Button type="button" variant="outline" disabled={saving || deleting}>
                  Cancel
                </Button>
              </Link>
              <Button type="submit" disabled={saving || deleting || !!schemaError}>
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
