'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AdminNav } from '@/components/admin-nav';

export default function NewTemplatePage() {
  const router = useRouter();
  const [url, setUrl] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Step 1: Scraping
      setProgress('Scraping landing page...');

      const response = await fetch('/api/templates/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, name }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create template');
      }

      setProgress('Analyzing with AI...');
      await response.json();

      setProgress('Template created successfully!');

      // Redirect to templates list
      setTimeout(() => {
        router.push('/admin/templates');
      }, 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setProgress('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AdminNav />
      <div className="container mx-auto py-10 max-w-2xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">Create New Template</h1>
          <p className="text-muted-foreground mt-2">
            Enter the URL of a landing page to analyze and create a reusable template
          </p>
        </div>

      <Card>
        <CardHeader>
          <CardTitle>Template Details</CardTitle>
          <CardDescription>
            Paste a landing page URL and we&apos;ll analyze its structure using AI
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="url">Landing Page URL *</Label>
              <Input
                id="url"
                type="url"
                placeholder="https://example.com/landing-page"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
                disabled={loading}
              />
              <p className="text-sm text-muted-foreground">
                Enter the full URL of the landing page you want to analyze
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Template Name (optional)</Label>
              <Input
                id="name"
                type="text"
                placeholder="e.g., SaaS Hero Template"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
              />
              <p className="text-sm text-muted-foreground">
                Leave blank to use the page title automatically
              </p>
            </div>

            {error && (
              <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-md">
                {error}
              </div>
            )}

            {progress && (
              <div className="bg-primary/10 text-primary px-4 py-3 rounded-md">
                {progress}
              </div>
            )}

            <div className="flex gap-4">
              <Button type="submit" disabled={loading}>
                {loading ? 'Creating Template...' : 'Create Template'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push('/admin/templates')}
                disabled={loading}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="mt-8 p-4 bg-muted rounded-lg">
        <h3 className="font-semibold mb-2">How it works:</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
          <li>We scrape the landing page HTML and CSS</li>
          <li>AI analyzes the page structure and identifies sections</li>
          <li>A template schema is generated with editable content slots</li>
          <li>You can use this template to create similar landing pages quickly</li>
        </ol>
      </div>
      </div>
    </>
  );
}
