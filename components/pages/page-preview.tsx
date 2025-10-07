'use client';

import { TemplateSchema, PageContent, StyleConfig } from '@/types';

interface PagePreviewProps {
  schema: TemplateSchema;
  content: PageContent;
  styles?: StyleConfig;
}

export function PagePreview({ schema, content, styles }: PagePreviewProps) {
  const effectiveStyles = styles || schema.defaultStyles;

  const getContent = (sectionId: string, slotId: string): string => {
    return content[sectionId]?.[slotId] || '';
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
    return (
      <section
        key={section.id}
        className="py-20 px-4"
        style={{ backgroundColor: effectiveStyles.colors.background }}
      >
        <div className="container mx-auto max-w-4xl text-center">
          {section.slots.map((slot) => {
            const value = getContent(section.id, slot.id);
            if (!value) return null;

            if (slot.type === 'image') {
              return (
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
                <p
                  key={slot.id}
                  className="text-xl mb-8"
                  style={{
                    color: effectiveStyles.colors.text,
                    fontFamily: effectiveStyles.fonts.body,
                  }}
                >
                  {value}
                </p>
              );
            }

            if (slot.type === 'link' && slot.id.includes('cta')) {
              const ctaText = section.slots.find(s => s.id.includes('cta') && s.type === 'text');
              const buttonText = ctaText ? getContent(section.id, ctaText.id) : 'Learn More';

              return (
                <a
                  key={slot.id}
                  href={value}
                  className="inline-block px-8 py-3 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-shadow"
                  style={{
                    backgroundColor: effectiveStyles.colors.primary,
                    color: '#ffffff',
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
    const gridCols = section.layout === 'three-column' ? 3 : section.layout === 'two-column' ? 2 : 1;

    return (
      <section key={section.id} className="py-16 px-4" style={{ backgroundColor: effectiveStyles.colors.background }}>
        <div className="container mx-auto max-w-6xl">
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
          <div className={`grid grid-cols-1 md:grid-cols-${gridCols} gap-8`}>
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
                    {descSlot && (
                      <p style={{ color: effectiveStyles.colors.text }}>
                        {getContent(section.id, descSlot.id)}
                      </p>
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
    return (
      <section
        key={section.id}
        className="py-20 px-4 text-center"
        style={{ backgroundColor: effectiveStyles.colors.primary }}
      >
        <div className="container mx-auto max-w-4xl">
          {section.slots.map((slot) => {
            const value = getContent(section.id, slot.id);
            if (!value) return null;

            if (slot.label.toLowerCase().includes('headline')) {
              return (
                <h2 key={slot.id} className="text-4xl font-bold mb-6 text-white">
                  {value}
                </h2>
              );
            }

            if (slot.type === 'link') {
              const buttonText = section.slots.find(s => s.type === 'text' && s.id.includes('button'));
              return (
                <a
                  key={slot.id}
                  href={value}
                  className="inline-block px-8 py-3 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-shadow"
                  style={{
                    backgroundColor: '#ffffff',
                    color: effectiveStyles.colors.primary,
                  }}
                >
                  {buttonText ? getContent(section.id, buttonText.id) : 'Get Started'}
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
    return (
      <section key={section.id} className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {section.slots.filter(s => s.type === 'long-text' || s.type === 'rich-text').map((slot) => {
              const value = getContent(section.id, slot.id);
              if (!value) return null;

              return (
                <div key={slot.id} className="p-6 rounded-lg shadow-md" style={{ backgroundColor: effectiveStyles.colors.background }}>
                  <p className="italic" style={{ color: effectiveStyles.colors.text }}>
                    &quot;{value}&quot;
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  };

  const renderFooterSection = (section: typeof schema.sections[0]) => {
    return (
      <footer
        key={section.id}
        className="py-8 px-4 text-center"
        style={{ backgroundColor: effectiveStyles.colors.secondary }}
      >
        <div className="container mx-auto">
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
    return (
      <section key={section.id} className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-6" style={{ color: effectiveStyles.colors.text }}>
            {section.label}
          </h2>
          <div className="space-y-4">
            {section.slots.map((slot) => {
              const value = getContent(section.id, slot.id);
              if (!value) return null;

              if (slot.type === 'image') {
                return <img key={slot.id} src={value} alt={slot.label} className="w-full rounded-lg" />;
              }

              return (
                <div key={slot.id}>
                  <p className="font-semibold mb-1" style={{ color: effectiveStyles.colors.text }}>
                    {slot.label}
                  </p>
                  <p style={{ color: effectiveStyles.colors.text }}>{value}</p>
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
