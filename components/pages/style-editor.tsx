'use client';

import { StyleConfig } from '@/types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { GOOGLE_FONTS } from '@/lib/google-fonts';

interface StyleEditorProps {
  styles: StyleConfig;
  onChange: (styles: StyleConfig) => void;
}

export function StyleEditor({ styles, onChange }: StyleEditorProps) {
  // Ensure complete style structure with defaults
  const safeStyles: StyleConfig = {
    colors: {
      primary: styles.colors?.primary || '#3B82F6',
      secondary: styles.colors?.secondary || '#1E40AF',
      accent: styles.colors?.accent || '#F59E0B',
      background: styles.colors?.background || '#FFFFFF',
      text: styles.colors?.text || '#1F2937',
    },
    fonts: {
      heading: styles.fonts?.heading || 'Inter, sans-serif',
      body: styles.fonts?.body || 'Inter, sans-serif',
    },
    spacing: styles.spacing || {},
    typography: styles.typography || {},
    buttons: styles.buttons || {},
  };

  const updateColor = (key: keyof StyleConfig['colors'], value: string) => {
    onChange({
      ...safeStyles,
      colors: {
        ...safeStyles.colors,
        [key]: value,
      },
    });
  };

  const updateFont = (key: keyof StyleConfig['fonts'], value: string) => {
    onChange({
      ...safeStyles,
      fonts: {
        ...safeStyles.fonts,
        [key]: value,
      },
    });
  };

  const updateSpacing = (key: string, value: string) => {
    onChange({
      ...safeStyles,
      spacing: {
        ...safeStyles.spacing,
        [key]: value,
      },
    });
  };

  const updateTypography = (key: string, value: string) => {
    onChange({
      ...safeStyles,
      typography: {
        ...safeStyles.typography,
        [key]: value,
      },
    });
  };

  const updateButton = (key: string, value: string) => {
    onChange({
      ...safeStyles,
      buttons: {
        ...safeStyles.buttons,
        [key]: value,
      },
    });
  };

  return (
    <div className="space-y-4">
      <Accordion type="multiple" defaultValue={['colors', 'fonts']} className="w-full">
        {/* Colors */}
        <AccordionItem value="colors">
          <AccordionTrigger className="text-lg font-semibold">Colors</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="primary-color">Primary</Label>
                  <div className="flex gap-2 items-center mt-1">
                    <Input
                      id="primary-color"
                      type="color"
                      value={safeStyles.colors.primary}
                      onChange={(e) => updateColor('primary', e.target.value)}
                      className="w-16 h-10 p-1 cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={safeStyles.colors.primary}
                      onChange={(e) => updateColor('primary', e.target.value)}
                      className="flex-1 font-mono text-sm"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="secondary-color">Secondary</Label>
                  <div className="flex gap-2 items-center mt-1">
                    <Input
                      id="secondary-color"
                      type="color"
                      value={safeStyles.colors.secondary}
                      onChange={(e) => updateColor('secondary', e.target.value)}
                      className="w-16 h-10 p-1 cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={safeStyles.colors.secondary}
                      onChange={(e) => updateColor('secondary', e.target.value)}
                      className="flex-1 font-mono text-sm"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="accent-color">Accent</Label>
                  <div className="flex gap-2 items-center mt-1">
                    <Input
                      id="accent-color"
                      type="color"
                      value={safeStyles.colors.accent}
                      onChange={(e) => updateColor('accent', e.target.value)}
                      className="w-16 h-10 p-1 cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={safeStyles.colors.accent}
                      onChange={(e) => updateColor('accent', e.target.value)}
                      className="flex-1 font-mono text-sm"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="background-color">Background</Label>
                  <div className="flex gap-2 items-center mt-1">
                    <Input
                      id="background-color"
                      type="color"
                      value={safeStyles.colors.background}
                      onChange={(e) => updateColor('background', e.target.value)}
                      className="w-16 h-10 p-1 cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={safeStyles.colors.background}
                      onChange={(e) => updateColor('background', e.target.value)}
                      className="flex-1 font-mono text-sm"
                    />
                  </div>
                </div>

                <div className="col-span-2">
                  <Label htmlFor="text-color">Text</Label>
                  <div className="flex gap-2 items-center mt-1">
                    <Input
                      id="text-color"
                      type="color"
                      value={safeStyles.colors.text}
                      onChange={(e) => updateColor('text', e.target.value)}
                      className="w-16 h-10 p-1 cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={safeStyles.colors.text}
                      onChange={(e) => updateColor('text', e.target.value)}
                      className="flex-1 font-mono text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Fonts */}
        <AccordionItem value="fonts">
          <AccordionTrigger className="text-lg font-semibold">Typography</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 pt-2">
              <div>
                <Label htmlFor="heading-font">Heading Font</Label>
                <Select
                  value={safeStyles.fonts.heading}
                  onValueChange={(value) => updateFont('heading', value)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select a font" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px]">
                    {GOOGLE_FONTS.map((font) => (
                      <SelectItem
                        key={font}
                        value={font}
                        style={{ fontFamily: font }}
                      >
                        {font}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="body-font">Body Font</Label>
                <Select
                  value={safeStyles.fonts.body}
                  onValueChange={(value) => updateFont('body', value)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select a font" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px]">
                    {GOOGLE_FONTS.map((font) => (
                      <SelectItem
                        key={font}
                        value={font}
                        style={{ fontFamily: font }}
                      >
                        {font}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="heading-size">Heading Size</Label>
                <Input
                  id="heading-size"
                  type="text"
                  value={safeStyles.typography?.headingSize || '3rem'}
                  onChange={(e) => updateTypography('headingSize', e.target.value)}
                  placeholder="3rem"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="body-size">Body Size</Label>
                <Input
                  id="body-size"
                  type="text"
                  value={safeStyles.typography?.bodySize || '1rem'}
                  onChange={(e) => updateTypography('bodySize', e.target.value)}
                  placeholder="1rem"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="line-height">Line Height</Label>
                <Input
                  id="line-height"
                  type="text"
                  value={safeStyles.typography?.lineHeight || '1.6'}
                  onChange={(e) => updateTypography('lineHeight', e.target.value)}
                  placeholder="1.6"
                  className="mt-1"
                />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Spacing */}
        <AccordionItem value="spacing">
          <AccordionTrigger className="text-lg font-semibold">Spacing</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 pt-2">
              <div>
                <Label htmlFor="container-width">Container Max Width</Label>
                <Input
                  id="container-width"
                  type="text"
                  value={safeStyles.spacing?.containerMaxWidth || '80rem'}
                  onChange={(e) => updateSpacing('containerMaxWidth', e.target.value)}
                  placeholder="80rem or 1200px"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="section-padding">Section Padding</Label>
                <Input
                  id="section-padding"
                  type="text"
                  value={safeStyles.spacing?.sectionPadding || '4rem 2rem'}
                  onChange={(e) => updateSpacing('sectionPadding', e.target.value)}
                  placeholder="4rem 2rem"
                  className="mt-1"
                />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Buttons */}
        <AccordionItem value="buttons">
          <AccordionTrigger className="text-lg font-semibold">Buttons</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 pt-2">
              {/* Button Colors */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="button-bg-color">Background Color</Label>
                  <div className="flex gap-2 items-center mt-1">
                    <Input
                      id="button-bg-color"
                      type="color"
                      value={safeStyles.buttons?.backgroundColor || safeStyles.colors.primary}
                      onChange={(e) => updateButton('backgroundColor', e.target.value)}
                      className="w-16 h-10 p-1 cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={safeStyles.buttons?.backgroundColor || safeStyles.colors.primary}
                      onChange={(e) => updateButton('backgroundColor', e.target.value)}
                      className="flex-1 font-mono text-sm"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="button-text-color">Text Color</Label>
                  <div className="flex gap-2 items-center mt-1">
                    <Input
                      id="button-text-color"
                      type="color"
                      value={safeStyles.buttons?.textColor || '#FFFFFF'}
                      onChange={(e) => updateButton('textColor', e.target.value)}
                      className="w-16 h-10 p-1 cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={safeStyles.buttons?.textColor || '#FFFFFF'}
                      onChange={(e) => updateButton('textColor', e.target.value)}
                      className="flex-1 font-mono text-sm"
                    />
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="button-border-radius">Border Radius</Label>
                <Input
                  id="button-border-radius"
                  type="text"
                  value={safeStyles.buttons?.borderRadius || '0.5rem'}
                  onChange={(e) => updateButton('borderRadius', e.target.value)}
                  placeholder="0.5rem or 8px"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="button-font-size">Font Size</Label>
                <Input
                  id="button-font-size"
                  type="text"
                  value={safeStyles.buttons?.fontSize || '1rem'}
                  onChange={(e) => updateButton('fontSize', e.target.value)}
                  placeholder="1rem or 16px"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="button-font-weight">Font Weight</Label>
                <Select
                  value={safeStyles.buttons?.fontWeight || '600'}
                  onValueChange={(value) => updateButton('fontWeight', value)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select weight" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="400">Normal (400)</SelectItem>
                    <SelectItem value="500">Medium (500)</SelectItem>
                    <SelectItem value="600">Semibold (600)</SelectItem>
                    <SelectItem value="700">Bold (700)</SelectItem>
                    <SelectItem value="800">Extra Bold (800)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="button-padding-x">Horizontal Padding</Label>
                <Input
                  id="button-padding-x"
                  type="text"
                  value={safeStyles.buttons?.paddingX || '2rem'}
                  onChange={(e) => updateButton('paddingX', e.target.value)}
                  placeholder="2rem or 32px"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="button-padding-y">Vertical Padding</Label>
                <Input
                  id="button-padding-y"
                  type="text"
                  value={safeStyles.buttons?.paddingY || '0.75rem'}
                  onChange={(e) => updateButton('paddingY', e.target.value)}
                  placeholder="0.75rem or 12px"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="button-hover-effect">Hover Effect</Label>
                <Select
                  value={safeStyles.buttons?.hoverEffect || 'shadow'}
                  onValueChange={(value) => updateButton('hoverEffect', value)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select effect" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="shadow">Enhanced Shadow</SelectItem>
                    <SelectItem value="darken">Darken Color</SelectItem>
                    <SelectItem value="lighten">Lighten Color</SelectItem>
                    <SelectItem value="scale">Slight Grow (Scale)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
