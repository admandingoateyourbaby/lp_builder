'use client';

import { TemplateSchema, ContentSlot, PageContent } from '@/types';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PageFormProps {
  schema: TemplateSchema;
  content: PageContent;
  onChange: (content: PageContent) => void;
}

export function PageForm({ schema, content, onChange }: PageFormProps) {
  const handleSlotChange = (sectionId: string, slotId: string, value: string) => {
    const newContent = {
      ...content,
      [sectionId]: {
        ...content[sectionId],
        [slotId]: value,
      },
    };
    onChange(newContent);
  };

  const renderSlotField = (sectionId: string, slot: ContentSlot) => {
    const value = content[sectionId]?.[slot.id] || '';

    switch (slot.type) {
      case 'text':
      case 'link':
        return (
          <div key={slot.id} className="space-y-2">
            <Label htmlFor={`${sectionId}-${slot.id}`}>
              {slot.label}
              {slot.required && <span className="text-destructive ml-1">*</span>}
            </Label>
            <Input
              id={`${sectionId}-${slot.id}`}
              type={slot.type === 'link' ? 'url' : 'text'}
              placeholder={slot.placeholder}
              value={value}
              onChange={(e) => handleSlotChange(sectionId, slot.id, e.target.value)}
              required={slot.required}
            />
          </div>
        );

      case 'long-text':
      case 'rich-text':
        return (
          <div key={slot.id} className="space-y-2">
            <Label htmlFor={`${sectionId}-${slot.id}`}>
              {slot.label}
              {slot.required && <span className="text-destructive ml-1">*</span>}
            </Label>
            <Textarea
              id={`${sectionId}-${slot.id}`}
              placeholder={slot.placeholder}
              value={value}
              onChange={(e) => handleSlotChange(sectionId, slot.id, e.target.value)}
              required={slot.required}
              rows={slot.type === 'rich-text' ? 6 : 3}
            />
          </div>
        );

      case 'image':
        return (
          <div key={slot.id} className="space-y-2">
            <Label htmlFor={`${sectionId}-${slot.id}`}>
              {slot.label}
              {slot.required && <span className="text-destructive ml-1">*</span>}
            </Label>
            <Input
              id={`${sectionId}-${slot.id}`}
              type="url"
              placeholder={slot.placeholder || 'Enter image URL'}
              value={value}
              onChange={(e) => handleSlotChange(sectionId, slot.id, e.target.value)}
              required={slot.required}
            />
            {value && (
              <div className="mt-2">
                <img
                  src={value}
                  alt={slot.label}
                  className="max-w-full h-32 object-cover rounded border"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>
        );

      case 'video':
        return (
          <div key={slot.id} className="space-y-2">
            <Label htmlFor={`${sectionId}-${slot.id}`}>
              {slot.label}
              {slot.required && <span className="text-destructive ml-1">*</span>}
            </Label>
            <Input
              id={`${sectionId}-${slot.id}`}
              type="url"
              placeholder={slot.placeholder || 'YouTube or Vimeo URL'}
              value={value}
              onChange={(e) => handleSlotChange(sectionId, slot.id, e.target.value)}
              required={slot.required}
            />
            <p className="text-xs text-muted-foreground">
              Enter YouTube or Vimeo video URL
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {schema.sections.map((section) => (
        <Card key={section.id}>
          <CardHeader>
            <CardTitle className="text-lg">{section.label}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {section.slots.map((slot) => renderSlotField(section.id, slot))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
