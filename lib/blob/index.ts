import { put, del } from '@vercel/blob';

/**
 * Upload screenshot to Vercel Blob storage
 */
export async function uploadScreenshot(
  screenshot: Buffer,
  filename: string
): Promise<string> {
  try {
    const blob = await put(`screenshots/${filename}.png`, screenshot, {
      access: 'public',
      contentType: 'image/png',
    });

    return blob.url;
  } catch (error) {
    console.error('Error uploading screenshot:', error);
    throw new Error('Failed to upload screenshot');
  }
}

/**
 * Delete screenshot from Vercel Blob storage
 */
export async function deleteScreenshot(url: string): Promise<void> {
  try {
    await del(url);
  } catch (error) {
    console.error('Error deleting screenshot:', error);
    // Don't throw - deletion failures shouldn't break the app
  }
}

/**
 * Generate a unique filename for screenshot
 */
export function generateScreenshotFilename(templateId: string): string {
  const timestamp = Date.now();
  return `template-${templateId}-${timestamp}`;
}
