import puppeteer, { Browser, Page } from 'puppeteer';

export interface ScrapedPage {
  html: string;
  css: string;
  screenshot: Buffer;
  title: string;
  url: string;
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
