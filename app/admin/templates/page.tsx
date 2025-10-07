'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface Template {
  id: string;
  name: string;
  sourceUrl: string;
  thumbnailUrl: string;
  createdAt: string;
  _count: {
    pages: number;
  };
}

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      const response = await fetch('/api/templates');
      if (!response.ok) throw new Error('Failed to fetch templates');
      const data = await response.json();
      setTemplates(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto py-10">
        <p>Loading templates...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold">Templates</h1>
          <p className="text-muted-foreground mt-2">
            Manage your landing page templates
          </p>
        </div>
        <Link href="/admin/templates/new">
          <Button>Create New Template</Button>
        </Link>
      </div>

      {error && (
        <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-md mb-6">
          {error}
        </div>
      )}

      {templates.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center">
            <p className="text-muted-foreground mb-4">No templates yet</p>
            <Link href="/admin/templates/new">
              <Button>Create Your First Template</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <Card key={template.id} className="overflow-hidden">
              <CardHeader className="p-0">
                {template.thumbnailUrl ? (
                  <div className="relative h-48 bg-muted">
                    <Image
                      src={template.thumbnailUrl}
                      alt={template.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="h-48 bg-muted flex items-center justify-center">
                    <p className="text-muted-foreground">No preview</p>
                  </div>
                )}
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-lg mb-2">{template.name}</CardTitle>
                <CardDescription className="text-sm mb-2">
                  <a
                    href={template.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {new URL(template.sourceUrl).hostname}
                  </a>
                </CardDescription>
                <div className="text-sm text-muted-foreground">
                  <p>{template._count.pages} pages using this template</p>
                  <p>Created {new Date(template.createdAt).toLocaleDateString()}</p>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Link href={`/admin/pages/new?template=${template.id}`} className="w-full">
                  <Button className="w-full">Use Template</Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
