'use client';

import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { SectionLayoutSettings } from '@/types';

interface SectionLayoutSelectorProps {
  sectionId: string;
  currentLayout: string; // from template schema
  settings?: SectionLayoutSettings;
  onChange: (settings: SectionLayoutSettings) => void;
}

export function SectionLayoutSelector({
  sectionId,
  currentLayout,
  settings = {},
  onChange,
}: SectionLayoutSelectorProps) {
  // Determine default column count based on template layout
  const getDefaultColumns = (): '1' | '2' | '3' => {
    if (currentLayout === 'three-column') return '3';
    if (currentLayout === 'two-column') return '2';
    return '1';
  };

  const defaultColumns = getDefaultColumns();

  // Get effective layout for each breakpoint
  const mobileLayout = settings.mobile || defaultColumns;
  const tabletLayout = settings.tablet || defaultColumns;
  const desktopLayout = settings.desktop || defaultColumns;

  // Check if a breakpoint is customized
  const isMobileCustom = !!settings.mobile;
  const isTabletCustom = !!settings.tablet;
  const isDesktopCustom = !!settings.desktop;

  const handleBreakpointToggle = (breakpoint: 'mobile' | 'tablet' | 'desktop', enabled: boolean) => {
    const newSettings = { ...settings };

    if (!enabled) {
      // Remove customization
      delete newSettings[breakpoint];
    } else {
      // Add customization with default value
      newSettings[breakpoint] = defaultColumns;
    }

    onChange(newSettings);
  };

  const handleLayoutChange = (breakpoint: 'mobile' | 'tablet' | 'desktop', value: '1' | '2' | '3') => {
    onChange({
      ...settings,
      [breakpoint]: value,
    });
  };

  const handleApplyToAll = () => {
    // Apply desktop layout to all breakpoints
    onChange({
      mobile: desktopLayout,
      tablet: desktopLayout,
      desktop: desktopLayout,
    });
  };

  return (
    <div className="space-y-3 p-4 bg-gray-50 border rounded-lg">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-semibold">Layout Configuration</Label>
        <button
          type="button"
          onClick={handleApplyToAll}
          className="text-xs text-blue-600 hover:text-blue-700 hover:underline"
        >
          Apply to All Devices
        </button>
      </div>

      <div className="space-y-3">
        {/* Mobile */}
        <div className="flex items-center gap-3">
          <Checkbox
            id={`${sectionId}-mobile`}
            checked={isMobileCustom}
            onCheckedChange={(checked) => handleBreakpointToggle('mobile', checked as boolean)}
          />
          <Label htmlFor={`${sectionId}-mobile`} className="text-sm flex-1">
            📱 Mobile
          </Label>
          <Select
            value={mobileLayout}
            onValueChange={(value) => handleLayoutChange('mobile', value as '1' | '2' | '3')}
            disabled={!isMobileCustom}
          >
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Column</SelectItem>
              <SelectItem value="2">2 Columns</SelectItem>
              <SelectItem value="3">3 Columns</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Tablet */}
        <div className="flex items-center gap-3">
          <Checkbox
            id={`${sectionId}-tablet`}
            checked={isTabletCustom}
            onCheckedChange={(checked) => handleBreakpointToggle('tablet', checked as boolean)}
          />
          <Label htmlFor={`${sectionId}-tablet`} className="text-sm flex-1">
            💻 Tablet
          </Label>
          <Select
            value={tabletLayout}
            onValueChange={(value) => handleLayoutChange('tablet', value as '1' | '2' | '3')}
            disabled={!isTabletCustom}
          >
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Column</SelectItem>
              <SelectItem value="2">2 Columns</SelectItem>
              <SelectItem value="3">3 Columns</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Desktop */}
        <div className="flex items-center gap-3">
          <Checkbox
            id={`${sectionId}-desktop`}
            checked={isDesktopCustom}
            onCheckedChange={(checked) => handleBreakpointToggle('desktop', checked as boolean)}
          />
          <Label htmlFor={`${sectionId}-desktop`} className="text-sm flex-1">
            🖥️ Desktop
          </Label>
          <Select
            value={desktopLayout}
            onValueChange={(value) => handleLayoutChange('desktop', value as '1' | '2' | '3')}
            disabled={!isDesktopCustom}
          >
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Column</SelectItem>
              <SelectItem value="2">2 Columns</SelectItem>
              <SelectItem value="3">3 Columns</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <p className="text-xs text-muted-foreground mt-2">
        ℹ️ Check a device to customize its layout. Unchecked devices use the template default ({defaultColumns} {defaultColumns === '1' ? 'column' : 'columns'}).
      </p>
    </div>
  );
}
