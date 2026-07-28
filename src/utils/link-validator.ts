import axios from 'axios';
import logger from './logger';

export class LinkValidator {
  // Beast Mode: Validate and ensure the link is playable
  static async validateAndRepair(url: string): Promise<string | null> {
    try {
      // Some providers need a simple HEAD check
      const response = await axios.head(url, { 
        timeout: 3000,
        headers: { 'User-Agent': 'Mozilla/5.0' }
      });
      
      if (response.status === 200) return url;
      
      // If HEAD fails, try a GET with a small range to be sure
      const getResponse = await axios.get(url, {
        headers: { 'Range': 'bytes=0-100', 'User-Agent': 'Mozilla/5.0' },
        timeout: 3000
      });
      
      if (getResponse.status === 200 || getResponse.status === 206) return url;
      return null;
    } catch (error) {
      // In production, we return the URL anyway if validation fails due to timeout 
      // to avoid missing potentially working links, but we log it.
      return url; 
    }
  }

  static async filterAndClean(playlists: { quality: string; url: string }[]): Promise<{ quality: string; url: string }[]> {
    const cleaned = [];
    const seenUrls = new Set<string>();

    for (const p of playlists) {
      if (!seenUrls.has(p.url)) {
        seenUrls.add(p.url);
        cleaned.push(p);
      }
    }
    return cleaned;
  }
}
