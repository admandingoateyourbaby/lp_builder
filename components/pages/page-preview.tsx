'use client';

import { useEffect } from 'react';
import { TemplateSchema, PageContent, StyleConfig, SectionLayoutSettings } from '@/types';
import { getGoogleFontsUrl } from '@/lib/google-fonts';

interface PagePreviewProps {
  schema: TemplateSchema;
  content: PageContent;
  styles?: StyleConfig;
}

export function PagePreview({ schema, content, styles }: PagePreviewProps) {
  // Ensure we have complete default styles
  const defaultStyleConfig: StyleConfig = {
    colors: {
      primary: '#3B82F6',
      secondary: '#1E40AF',
      accent: '#F59E0B',
      background: '#FFFFFF',
      text: '#1F2937',
    },
    fonts: {
      heading: 'Inter, sans-serif',
      body: 'Inter, sans-serif',
    },
  };

  const effectiveStyles: StyleConfig = {
    colors: {
      ...(defaultStyleConfig.colors),
      ...(styles?.colors || schema.defaultStyles?.colors || {}),
    },
    fonts: {
      ...(defaultStyleConfig.fonts),
      ...(styles?.fonts || schema.defaultStyles?.fonts || {}),
    },
    spacing: styles?.spacing || schema.defaultStyles?.spacing,
    typography: styles?.typography || schema.defaultStyles?.typography,
  };

  // Load Google Fonts dynamically
  useEffect(() => {
    const fonts = [effectiveStyles.fonts.heading, effectiveStyles.fonts.body];
    const fontsUrl = getGoogleFontsUrl(fonts);

    // Check if link already exists
    const existingLink = document.querySelector(`link[href*="fonts.googleapis.com"]`);
    if (existingLink) {
      existingLink.setAttribute('href', fontsUrl);
    } else {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = fontsUrl;
      document.head.appendChild(link);
    }
  }, [effectiveStyles.fonts.heading, effectiveStyles.fonts.body]);

  const getContent = (sectionId: string, slotId: string): string => {
    const value = content[sectionId]?.[slotId];
    return typeof value === 'string' ? value : '';
  };

  const getLayoutSettings = (sectionId: string): SectionLayoutSettings => {
    const sectionContent = content[sectionId];
    return (sectionContent?._layout as SectionLayoutSettings) || {};
  };

  // Helper to check if content is HTML
  const isHTML = (str: string): boolean => {
    return /<\/?[a-z][\s\S]*>/i.test(str);
  };

  // Helper to render content (plain text or HTML)
  const renderContent = (content: string, className?: string, style?: React.CSSProperties) => {
    if (isHTML(content)) {
      return (
        <div
          className={className}
          style={style}
          dangerouslySetInnerHTML={{ __html: content }}
        />
      );
    }
    return (
      <p className={className} style={style}>
        {content}
      </p>
    );
  };

  const renderSection = (section: typeof schema.sections[0]) => {
    const sectionContent = content[section.id] || {};
    const hasContent = Object.values(sectionContent).some(v => v);

    // Don't render empty sections
    if (!hasContent) {
      return (
        <div key={section.id} className="py-12 px-4 text-center border-2 border-dashed border-gray-300 rounded-lg">
          <p className="text-muted-foreground">{section.label} - No content yet</p>
        </div>
      );
    }

    // Render based on section type
    switch (section.type) {
      case 'hero':
        return renderHeroSection(section);
      case 'features':
        return renderFeaturesSection(section);
      case 'cta':
        return renderCTASection(section);
      case 'testimonials':
        return renderTestimonialsSection(section);
      case 'footer':
        return renderFooterSection(section);
      default:
        return renderCustomSection(section);
    }
  };

  const renderHeroSection = (section: typeof schema.sections[0]) => {
    const bgColor = section.background?.color || effectiveStyles.colors.background;
    const bgImage = section.background?.image;
    const padding = section.spacing?.padding || '5rem 1rem';
    const containerMaxWidth = effectiveStyles.spacing?.containerMaxWidth || '80rem';

    // Check if this section has a CTA button (link + text pair)
    const hasCtaButton = section.slots.some(s => s.type === 'link' && (s.id.includes('cta') || s.label.toLowerCase().includes('button')));

    return (
      <section
        key={section.id}
        className="px-4"
        style={{
          backgroundColor: bgColor,
          backgroundImage: bgImage,
          padding: padding,
        }}
      >
        <div className="container mx-auto text-center" style={{ maxWidth: containerMaxWidth }}>
          {section.slots.map((slot) => {
            const value = getContent(section.id, slot.id);
            if (!value) return null;

            // Skip rendering text that's meant for button text
            if (hasCtaButton && slot.type === 'text' &&
                (slot.id.includes('cta') || slot.id.includes('button') ||
                 slot.label.toLowerCase().includes('button text') || slot.label.toLowerCase().includes('cta text'))) {
              return null;
            }

            if (slot.type === 'image') {
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={slot.id}
                  src={value}
                  alt={slot.label}
                  className="w-full max-w-2xl mx-auto mb-8 rounded-lg shadow-lg"
                />
              );
            }

            if (slot.id.includes('headline') || slot.label.toLowerCase().includes('headline')) {
              return (
                <h1
                  key={slot.id}
                  className="text-5xl font-bold mb-6"
                  style={{
                    color: effectiveStyles.colors.text,
                    fontFamily: effectiveStyles.fonts.heading,
                  }}
                >
                  {value}
                </h1>
              );
            }

            if (slot.id.includes('subheadline') || slot.label.toLowerCase().includes('subheadline')) {
              return (
                <div key={slot.id}>
                  {renderContent(
                    value,
                    'text-xl mb-8',
                    {
                      color: effectiveStyles.colors.text,
                      fontFamily: effectiveStyles.fonts.body,
                    }
                  )}
                </div>
              );
            }

            if (slot.type === 'link' && (slot.id.includes('cta') || slot.label.toLowerCase().includes('button'))) {
              // Find the corresponding button text - look for text slots with 'cta' or 'button' in their id/label
              const ctaText = section.slots.find(s =>
                s.type === 'text' &&
                (s.id.includes('cta') || s.id.includes('button') ||
                 s.label.toLowerCase().includes('button') || s.label.toLowerCase().includes('cta'))
              );
              const buttonText = ctaText ? getContent(section.id, ctaText.id) : 'Click Here';

              // Only render if we have a URL
              if (!value) return null;

              // Get button styles with defaults
              const buttonStyles = effectiveStyles.buttons || {};
              const backgroundColor = buttonStyles.backgroundColor || effectiveStyles.colors.primary;
              const textColor = buttonStyles.textColor || '#FFFFFF';
              const borderRadius = buttonStyles.borderRadius || '0.5rem';
              const fontSize = buttonStyles.fontSize || '1.125rem';
              const fontWeight = buttonStyles.fontWeight || '600';
              const paddingX = buttonStyles.paddingX || '2rem';
              const paddingY = buttonStyles.paddingY || '0.75rem';
              const hoverEffect = buttonStyles.hoverEffect || 'shadow';

              // Build hover class based on effect
              let hoverClass = 'hover:shadow-xl';
              if (hoverEffect === 'darken') hoverClass = 'hover:brightness-90';
              else if (hoverEffect === 'lighten') hoverClass = 'hover:brightness-110';
              else if (hoverEffect === 'scale') hoverClass = 'hover:scale-105';

              return (
                <a
                  key={slot.id}
                  href={value}
                  className={`inline-block shadow-lg transition-all duration-200 ${hoverClass}`}
                  style={{
                    backgroundColor,
                    color: textColor,
                    borderRadius,
                    fontSize,
                    fontWeight,
                    paddingLeft: paddingX,
                    paddingRight: paddingX,
                    paddingTop: paddingY,
                    paddingBottom: paddingY,
                  }}
                >
                  {buttonText}
                </a>
              );
            }

            return null;
          })}
        </div>
      </section>
    );
  };

  const renderFeaturesSection = (section: typeof schema.sections[0]) => {
    const bgColor = section.background?.color || effectiveStyles.colors.background;
    const padding = section.spacing?.padding || '4rem 1rem';
    const gap = section.spacing?.gap || '2rem';
    const containerMaxWidth = effectiveStyles.spacing?.containerMaxWidth || '80rem';

    // Get layout settings (custom or default from template)
    const layoutSettings = getLayoutSettings(section.id);

    // Determine default columns from template
    const getDefaultColumns = (): string => {
      if (section.layout === 'three-column') return '3';
      if (section.layout === 'two-column') return '2';
      return '1';
    };

    const defaultCols = getDefaultColumns();
    const mobileCols = layoutSettings.mobile || defaultCols;
    const tabletCols = layoutSettings.tablet || defaultCols;
    const desktopCols = layoutSettings.desktop || defaultCols;

    // Build grid class based on column counts
    // We need explicit class names for Tailwind JIT to work
    const getGridClass = () => {
      const colMap: Record<string, string> = {
        '1': 'grid-cols-1',
        '2': 'grid-cols-2',
        '3': 'grid-cols-3',
      };

      const mdColMap: Record<string, string> = {
        '1': 'md:grid-cols-1',
        '2': 'md:grid-cols-2',
        '3': 'md:grid-cols-3',
      };

      const lgColMap: Record<string, string> = {
        '1': 'lg:grid-cols-1',
        '2': 'lg:grid-cols-2',
        '3': 'lg:grid-cols-3',
      };

      const classes = ['grid'];

      // Mobile (base)
      classes.push(colMap[mobileCols]);

      // Tablet (md)
      if (tabletCols !== mobileCols) {
        classes.push(mdColMap[tabletCols]);
      }

      // Desktop (lg)
      if (desktopCols !== tabletCols) {
        classes.push(lgColMap[desktopCols]);
      }

      return classes.join(' ');
    };

    return (
      <section key={section.id} className="px-4" style={{ backgroundColor: bgColor, padding }}>
        <div className="container mx-auto" style={{ maxWidth: containerMaxWidth }}>
          {section.slots[0] && section.slots[0].label.toLowerCase().includes('headline') && (
            <h2
              className="text-4xl font-bold text-center mb-12"
              style={{
                color: effectiveStyles.colors.text,
                fontFamily: effectiveStyles.fonts.heading,
              }}
            >
              {getContent(section.id, section.slots[0].id)}
            </h2>
          )}
          <div
            className={getGridClass()}
            style={{ gap: gap }}
          >
            {section.slots.slice(1).reduce((acc: React.ReactElement[], slot) => {
              if (slot.label.toLowerCase().includes('title') || slot.label.toLowerCase().includes('heading')) {
                const descSlot = section.slots.find((s, i) =>
                  i > section.slots.indexOf(slot) &&
                  (s.label.toLowerCase().includes('description') || s.label.toLowerCase().includes('text'))
                );

                acc.push(
                  <div key={slot.id} className="p-6 rounded-lg" style={{ backgroundColor: `${effectiveStyles.colors.primary}10` }}>
                    <h3
                      className="text-xl font-semibold mb-3"
                      style={{ color: effectiveStyles.colors.text }}
                    >
                      {getContent(section.id, slot.id)}
                    </h3>
                    {descSlot && renderContent(
                      getContent(section.id, descSlot.id),
                      '',
                      { color: effectiveStyles.colors.text }
                    )}
                  </div>
                );
              }
              return acc;
            }, [])}
          </div>
        </div>
      </section>
    );
  };

  const renderCTASection = (section: typeof schema.sections[0]) => {
    const bgColor = section.background?.color || effectiveStyles.colors.primary;
    const padding = section.spacing?.padding || '5rem 1rem';
    const containerMaxWidth = effectiveStyles.spacing?.containerMaxWidth || '80rem';

    // Check if this section has a button
    const hasButton = section.slots.some(s => s.type === 'link');

    return (
      <section
        key={section.id}
        className="px-4 text-center"
        style={{ backgroundColor: bgColor, padding }}
      >
        <div className="container mx-auto" style={{ maxWidth: containerMaxWidth }}>
          {section.slots.map((slot) => {
            const value = getContent(section.id, slot.id);
            if (!value) return null;

            // Skip rendering text that's meant for button text
            if (hasButton && slot.type === 'text' &&
                (slot.id.includes('button') || slot.label.toLowerCase().includes('button text'))) {
              return null;
            }

            if (slot.label.toLowerCase().includes('headline')) {
              return (
                <h2 key={slot.id} className="text-4xl font-bold mb-6 text-white">
                  {value}
                </h2>
              );
            }

            if (slot.type === 'link') {
              // Find the corresponding button text
              const buttonTextSlot = section.slots.find(s =>
                s.type === 'text' &&
                (s.id.includes('button') || s.label.toLowerCase().includes('button'))
              );
              const buttonText = buttonTextSlot ? getContent(section.id, buttonTextSlot.id) : 'Get Started';

              // Only render if we have a URL
              if (!value) return null;

              // Get button styles with defaults
              const buttonStyles = effectiveStyles.buttons || {};
              const backgroundColor = buttonStyles.backgroundColor || effectiveStyles.colors.primary;
              const textColor = buttonStyles.textColor || '#FFFFFF';
              const borderRadius = buttonStyles.borderRadius || '0.5rem';
              const fontSize = buttonStyles.fontSize || '1.125rem';
              const fontWeight = buttonStyles.fontWeight || '600';
              const paddingX = buttonStyles.paddingX || '2rem';
              const paddingY = buttonStyles.paddingY || '0.75rem';
              const hoverEffect = buttonStyles.hoverEffect || 'shadow';

              // Build hover class based on effect
              let hoverClass = 'hover:shadow-xl';
              if (hoverEffect === 'darken') hoverClass = 'hover:brightness-90';
              else if (hoverEffect === 'lighten') hoverClass = 'hover:brightness-110';
              else if (hoverEffect === 'scale') hoverClass = 'hover:scale-105';

              // For CTA sections with colored backgrounds, invert the button colors for contrast
              const invertColors = section.background?.color || bgColor !== effectiveStyles.colors.background;

              return (
                <a
                  key={slot.id}
                  href={value}
                  className={`inline-block shadow-lg transition-all duration-200 ${hoverClass}`}
                  style={{
                    backgroundColor: invertColors ? '#ffffff' : backgroundColor,
                    color: invertColors ? effectiveStyles.colors.primary : textColor,
                    borderRadius,
                    fontSize,
                    fontWeight,
                    paddingLeft: paddingX,
                    paddingRight: paddingX,
                    paddingTop: paddingY,
                    paddingBottom: paddingY,
                  }}
                >
                  {buttonText}
                </a>
              );
            }

            return null;
          })}
        </div>
      </section>
    );
  };

  const renderTestimonialsSection = (section: typeof schema.sections[0]) => {
    // Get layout settings (custom or default from template)
    const layoutSettings = getLayoutSettings(section.id);

    // Determine default columns from template
    const getDefaultColumns = (): string => {
      if (section.layout === 'three-column' || section.layout === 'grid') return '3';
      if (section.layout === 'two-column') return '2';
      return '1';
    };

    const defaultCols = getDefaultColumns();
    const mobileCols = layoutSettings.mobile || defaultCols;
    const tabletCols = layoutSettings.tablet || defaultCols;
    const desktopCols = layoutSettings.desktop || defaultCols;

    // Build grid class
    const getGridClass = () => {
      const colMap: Record<string, string> = {
        '1': 'grid-cols-1',
        '2': 'grid-cols-2',
        '3': 'grid-cols-3',
      };

      const mdColMap: Record<string, string> = {
        '1': 'md:grid-cols-1',
        '2': 'md:grid-cols-2',
        '3': 'md:grid-cols-3',
      };

      const lgColMap: Record<string, string> = {
        '1': 'lg:grid-cols-1',
        '2': 'lg:grid-cols-2',
        '3': 'lg:grid-cols-3',
      };

      const classes = ['grid'];
      classes.push(colMap[mobileCols]);
      if (tabletCols !== mobileCols) {
        classes.push(mdColMap[tabletCols]);
      }
      if (desktopCols !== tabletCols) {
        classes.push(lgColMap[desktopCols]);
      }
      return classes.join(' ');
    };

    return (
      <section key={section.id} className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className={`${getGridClass()} gap-8`}>
            {section.slots.filter(s => s.type === 'long-text' || s.type === 'rich-text').map((slot) => {
              const value = getContent(section.id, slot.id);
              if (!value) return null;

              return (
                <div key={slot.id} className="p-6 rounded-lg shadow-md" style={{ backgroundColor: effectiveStyles.colors.background }}>
                  {renderContent(
                    `"${value}"`,
                    'italic',
                    { color: effectiveStyles.colors.text }
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  };

  const renderFooterSection = (section: typeof schema.sections[0]) => {
    const bgColor = section.background?.color || effectiveStyles.colors.secondary;
    const padding = section.spacing?.padding || '2rem 1rem';
    const containerMaxWidth = effectiveStyles.spacing?.containerMaxWidth || '80rem';

    return (
      <footer
        key={section.id}
        className="px-4 text-center"
        style={{ backgroundColor: bgColor, padding }}
      >
        <div className="container mx-auto" style={{ maxWidth: containerMaxWidth }}>
          {section.slots.map((slot) => {
            const value = getContent(section.id, slot.id);
            if (!value) return null;

            return (
              <p key={slot.id} className="text-white">
                {value}
              </p>
            );
          })}
        </div>
      </footer>
    );
  };

  const renderCustomSection = (section: typeof schema.sections[0]) => {
    const bgColor = section.background?.color || effectiveStyles.colors.background;
    const padding = section.spacing?.padding || '3rem 1rem';
    const containerMaxWidth = effectiveStyles.spacing?.containerMaxWidth || '80rem';

    return (
      <section key={section.id} className="px-4" style={{ backgroundColor: bgColor, padding }}>
        <div className="container mx-auto" style={{ maxWidth: containerMaxWidth }}>
          <h2 className="text-3xl font-bold mb-6" style={{ color: effectiveStyles.colors.text }}>
            {section.label}
          </h2>
          <div className="space-y-4">
            {section.slots.map((slot) => {
              const value = getContent(section.id, slot.id);
              if (!value) return null;

              if (slot.type === 'image') {
                // eslint-disable-next-line @next/next/no-img-element
                return <img key={slot.id} src={value} alt={slot.label} className="w-full rounded-lg" />;
              }

              return (
                <div key={slot.id}>
                  <p className="font-semibold mb-1" style={{ color: effectiveStyles.colors.text }}>
                    {slot.label}
                  </p>
                  {renderContent(value, '', { color: effectiveStyles.colors.text })}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  };

  return (
    <div className="bg-white min-h-screen">
      {schema.sections.map(renderSection)}
    </div>
  );
}
