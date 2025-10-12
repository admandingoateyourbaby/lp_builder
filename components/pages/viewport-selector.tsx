'use client';

import { Monitor, Tablet, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type Viewport = 'desktop' | 'tablet' | 'mobile';

interface ViewportSelectorProps {
  viewport: Viewport;
  onChange: (viewport: Viewport) => void;
}

export function ViewportSelector({ viewport, onChange }: ViewportSelectorProps) {
  return (
    <div className="flex items-center gap-1">
      <Button
        variant={viewport === 'desktop' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => onChange('desktop')}
        className="gap-2"
      >
        <Monitor className="h-4 w-4" />
        Desktop
      </Button>
      <Button
        variant={viewport === 'tablet' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => onChange('tablet')}
        className="gap-2"
      >
        <Tablet className="h-4 w-4" />
        Tablet
      </Button>
      <Button
        variant={viewport === 'mobile' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => onChange('mobile')}
        className="gap-2"
      >
        <Smartphone className="h-4 w-4" />
        Mobile
      </Button>
    </div>
  );
}

export function getViewportWidth(viewport: Viewport): string {
  switch (viewport) {
    case 'mobile':
      return '375px';
    case 'tablet':
      return '768px';
    case 'desktop':
    default:
      return '100%';
  }
}
