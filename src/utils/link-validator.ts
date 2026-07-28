import axios from 'axios';
import logger from './logger';

export class LinkValidator {
  // Beast Mode: Validate if a link is actually playable before returning it
  static async validate(url: string): Promise<boolean> {
    try {
      const response = await axios.head(url, { 
        timeout: 5000,
        headers: { 'User-Agent': 'Mozilla/5.0' }
      });
      return response.status === 200;
    } catch (error) {
      logger.warn(`[BeastMode] Link validation failed for: ${url}`);
      return false;
    }
  }

  static async filterValidLinks(playlists: { quality: string; url: string }[]): Promise<{ quality: string; url: string }[]> {
    const validationPromises = playlists.map(async (p) => {
      const isValid = await this.validate(p.url);
      return isValid ? p : null;
    });

    const results = await Promise.all(validationPromises);
    return results.filter((p): p is { quality: string; url: string } => p !== null);
  }
}
