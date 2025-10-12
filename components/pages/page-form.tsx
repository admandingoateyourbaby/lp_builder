'use client';

import { TemplateSchema, ContentSlot, PageContent, SectionLayoutSettings } from '@/types';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ImageUpload } from '@/components/image-upload';
import { RichTextEditor } from '@/components/rich-text-editor';
import { SectionLayoutSelector } from '@/components/pages/section-layout-selector';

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

  const handleLayoutChange = (sectionId: string, layoutSettings: SectionLayoutSettings) => {
    const newContent = {
      ...content,
      [sectionId]: {
        ...content[sectionId],
        _layout: layoutSettings,
      },
    };
    onChange(newContent);
  };

  const getLayoutSettings = (sectionId: string): SectionLayoutSettings => {
    const sectionContent = content[sectionId];
    return (sectionContent?._layout as SectionLayoutSettings) || {};
  };

  // Check if this slot is part of a button group (text + link pair)
  const isButtonTextSlot = (slot: ContentSlot, section: typeof schema.sections[0]) => {
    return slot.type === 'text' &&
           (slot.id.includes('button') || slot.id.includes('cta') ||
            slot.label.toLowerCase().includes('button text') || slot.label.toLowerCase().includes('cta text')) &&
           section.slots.some(s => s.type === 'link' && (s.id.includes('button') || s.id.includes('cta')));
  };

  const isButtonLinkSlot = (slot: ContentSlot) => {
    return slot.type === 'link' && (slot.id.includes('button') || slot.id.includes('cta'));
  };

  const renderSlotField = (sectionId: string, slot: ContentSlot) => {
    const rawValue = content[sectionId]?.[slot.id];
    const value = typeof rawValue === 'string' ? rawValue : '';

    switch (slot.type) {
      case 'text':
      case 'link':
        // Add visual indicator for button-related fields
        const isButtonField = slot.type === 'text' ? isButtonTextSlot(slot, schema.sections.find(s => s.id === sectionId)!) :
                             slot.type === 'link' ? isButtonLinkSlot(slot) : false;

        return (
          <div key={slot.id} className={`space-y-2 ${isButtonField ? 'p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-300 rounded-lg shadow-sm' : ''}`}>
            {isButtonField && slot.type === 'text' && (
              <div className="text-sm font-bold text-blue-800 mb-2 flex items-center gap-2 pb-2 border-b border-blue-200">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                </svg>
                🎯 Call-to-Action Button
              </div>
            )}
            <Label htmlFor={`${sectionId}-${slot.id}`} className={isButtonField ? 'font-semibold text-blue-900' : ''}>
              {slot.label}
              {slot.required && <span className="text-destructive ml-1">*</span>}
              {slot.type === 'text' && isButtonField && (
                <span className="text-xs font-normal text-blue-700 ml-2">(Text displayed on button)</span>
              )}
            </Label>
            <Input
              id={`${sectionId}-${slot.id}`}
              type={slot.type === 'link' ? 'url' : 'text'}
              placeholder={slot.placeholder}
              value={value}
              onChange={(e) => handleSlotChange(sectionId, slot.id, e.target.value)}
              required={slot.required}
              className={isButtonField ? 'border-blue-300 focus:border-blue-500 focus:ring-blue-500' : ''}
            />
            {slot.type === 'link' && isButtonLinkSlot(slot) && (
              <p className="text-xs text-blue-700 font-medium flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                URL where users will be directed when clicking the button
              </p>
            )}
            {slot.type === 'text' && isButtonField && (
              <p className="text-xs text-blue-700 font-medium flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Text that appears on the clickable button (e.g., &quot;Get Started&quot;, &quot;Learn More&quot;, &quot;Sign Up&quot;)
              </p>
            )}
          </div>
        );

      case 'long-text':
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
              rows={3}
            />
          </div>
        );

      case 'rich-text':
        return (
          <RichTextEditor
            key={slot.id}
            id={`${sectionId}-${slot.id}`}
            label={slot.label}
            value={value}
            onChange={(newValue) => handleSlotChange(sectionId, slot.id, newValue)}
            placeholder={slot.placeholder}
            required={slot.required}
          />
        );

      case 'image':
        return (
          <ImageUpload
            key={slot.id}
            id={`${sectionId}-${slot.id}`}
            label={slot.label}
            value={value}
            onChange={(newValue) => handleSlotChange(sectionId, slot.id, newValue)}
            required={slot.required}
          />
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
      {schema.sections.map((section) => {
        // Show layout selector for sections that have layout configurations
        // This includes features, testimonials, and custom sections with multi-column layouts
        const hasLayoutConfig = section.layout &&
                               (section.layout === 'two-column' ||
                                section.layout === 'three-column' ||
                                section.layout === 'grid');

        return (
          <Card key={section.id}>
            <CardHeader>
              <CardTitle className="text-lg">{section.label}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {hasLayoutConfig && (
                <SectionLayoutSelector
                  sectionId={section.id}
                  currentLayout={section.layout}
                  settings={getLayoutSettings(section.id)}
                  onChange={(layoutSettings) => handleLayoutChange(section.id, layoutSettings)}
                />
              )}
              {section.slots.map((slot) => renderSlotField(section.id, slot))}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
