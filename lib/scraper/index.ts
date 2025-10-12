import puppeteer, { Browser, Page } from 'puppeteer';

export interface ScrapedPage {
  html: string;
  css: string;
  screenshot: Buffer;
  title: string;
  url: string;
  layoutData: LayoutData;
}

export interface LayoutData {
  sections: SectionMetadata[];
  colors: string[];
  fonts: string[];
  viewport: {
    width: number;
    height: number;
  };
}

export interface SectionMetadata {
  selector: string;
  tagName: string;
  layout: {
    display: string;
    flexDirection?: string;
    gridTemplateColumns?: string;
    justifyContent?: string;
    alignItems?: string;
  };
  spacing: {
    padding: string;
    margin: string;
    gap?: string;
  };
  background: {
    color: string;
    image?: string;
  };
  typography: {
    fontSize: string;
    fontFamily: string;
    fontWeight: string;
    lineHeight: string;
    color: string;
  };
  dimensions: {
    width: number;
    height: number;
  };
  childCount: number;
  hasImages: boolean;
  hasButtons: boolean;
}

/**
 * Scrape a landing page and extract HTML, CSS, and screenshot
 */
export async function scrapeLandingPage(url: string): Promise<ScrapedPage> {
  let browser: Browser | null = null;
  let page: Page | null = null;

  try {
    // Launch browser
    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
      ],
    });

    page = await browser.newPage();

    // Set viewport for desktop
    await page.setViewport({
      width: 1920,
      height: 1080,
    });

    // Navigate to URL and wait for network to be idle
    await page.goto(url, {
      waitUntil: 'networkidle2',
      timeout: 30000,
    });

    // Additional wait to ensure dynamic content loads
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Extract HTML
    const html = await page.content();

    // Extract all CSS (inline and external)
    const css = await page.evaluate(() => {
      const styles: string[] = [];

      // Get inline styles
      const styleElements = document.querySelectorAll('style');
      styleElements.forEach((style) => {
        styles.push(style.textContent || '');
      });

      // Get computed styles from stylesheets
      const sheets = Array.from(document.styleSheets);
      sheets.forEach((sheet) => {
        try {
          const rules = Array.from(sheet.cssRules || []);
          rules.forEach((rule) => {
            styles.push(rule.cssText);
          });
        } catch (e) {
          // CORS or other errors accessing stylesheet
          console.warn('Could not access stylesheet:', e);
        }
      });

      return styles.join('\n');
    });

    // Get page title
    const title = await page.title();

    // Extract layout data
    const layoutData = await page.evaluate(() => {
      const sections: SectionMetadata[] = [];
      const colors = new Set<string>();
      const fonts = new Set<string>();

      // Find major sections (common landing page sections)
      const sectionSelectors = [
        'header', 'main', 'footer',
        'section', 'article',
        '[class*="hero"]', '[class*="features"]', '[class*="testimonial"]',
        '[class*="cta"]', '[class*="pricing"]',
        'body > div', 'body > main > *'
      ];

      const processedElements = new Set<Element>();

      sectionSelectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el) => {
          if (processedElements.has(el)) return;

          const rect = el.getBoundingClientRect();
          // Only include visible sections with significant height
          if (rect.height < 50 || rect.width < 100) return;

          processedElements.add(el);

          const styles = window.getComputedStyle(el);

          // Extract colors
          if (styles.backgroundColor && styles.backgroundColor !== 'rgba(0, 0, 0, 0)') {
            colors.add(styles.backgroundColor);
          }
          if (styles.color) {
            colors.add(styles.color);
          }

          // Extract fonts
          if (styles.fontFamily) {
            fonts.add(styles.fontFamily);
          }

          sections.push({
            selector: el.tagName.toLowerCase() + (el.className ? `.${el.className.split(' ')[0]}` : ''),
            tagName: el.tagName.toLowerCase(),
            layout: {
              display: styles.display,
              flexDirection: styles.display === 'flex' ? styles.flexDirection : undefined,
              gridTemplateColumns: styles.display === 'grid' ? styles.gridTemplateColumns : undefined,
              justifyContent: styles.justifyContent !== 'normal' ? styles.justifyContent : undefined,
              alignItems: styles.alignItems !== 'normal' ? styles.alignItems : undefined,
            },
            spacing: {
              padding: styles.padding,
              margin: styles.margin,
              gap: styles.gap !== 'normal' ? styles.gap : undefined,
            },
            background: {
              color: styles.backgroundColor,
              image: styles.backgroundImage !== 'none' ? styles.backgroundImage : undefined,
            },
            typography: {
              fontSize: styles.fontSize,
              fontFamily: styles.fontFamily,
              fontWeight: styles.fontWeight,
              lineHeight: styles.lineHeight,
              color: styles.color,
            },
            dimensions: {
              width: rect.width,
              height: rect.height,
            },
            childCount: el.children.length,
            hasImages: el.querySelectorAll('img').length > 0,
            hasButtons: el.querySelectorAll('button, a[class*="btn"], [role="button"]').length > 0,
          });
        });
      });

      return {
        sections: sections.slice(0, 10), // Limit to first 10 sections
        colors: Array.from(colors).slice(0, 20),
        fonts: Array.from(fonts).slice(0, 10),
        viewport: {
          width: window.innerWidth,
          height: window.innerHeight,
        },
      };
    });

    // Take screenshot
    const screenshot = await page.screenshot({
      fullPage: true,
      type: 'png',
    });

    return {
      html,
      css,
      screenshot: screenshot as Buffer,
      title,
      url,
      layoutData,
    };
  } catch (error) {
    console.error('Error scraping page:', error);
    throw new Error(`Failed to scrape page: ${error instanceof Error ? error.message : 'Unknown error'}`);
  } finally {
    // Clean up
    if (page) await page.close();
    if (browser) await browser.close();
  }
}

/**
 * Validate URL before scraping
 */
export function isValidUrl(urlString: string): boolean {
  try {
    const url = new URL(urlString);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}
