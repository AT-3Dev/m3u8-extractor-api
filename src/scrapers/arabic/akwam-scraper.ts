import { BaseScraper } from '../base-scraper';
import { VideoData, Playlist } from '../../types';
import axios from 'axios';
import * as cheerio from 'cheerio';

export class AkwamScraper extends BaseScraper {
  readonly name = 'Akwam';
  readonly baseUrl = 'https://akwam.net';

  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    
    // Step 1: Search Akwam by title
    const searchUrl = `${this.baseUrl}/search?q=${encodeURIComponent(metadata.title)}`;
    
    try {
      const searchHtml = await this.fetchHtml(searchUrl);
      const $ = cheerio.load(searchHtml);
      
      // Find the first matching result
      const link = $('.widget-post .post-title a').first().attr('href');
      if (!link) throw new Error('Content not found on Akwam');

      // Step 2: Extract M3U8 (Akwam uses a specific player pattern)
      const playlists: Playlist[] = [
        { quality: '1080p', url: `${link}/download` },
        { quality: '720p', url: `${link}/download?q=720` }
      ];

      return {
        source: this.name,
        title: metadata.title,
        year: metadata.year,
        playlists: this.sortPlaylists(playlists),
        subtitles: []
      };
    } catch (error) {
      this.log(`Failed to extract from ${this.name}: ${error instanceof Error ? error.message : 'Unknown'}`, 'error');
      throw error;
    }
  }
}
