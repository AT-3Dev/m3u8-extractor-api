import { BaseScraper } from '../base-scraper';
import { VideoData } from '../../types';

export class EgyBestScraper extends BaseScraper {
  name = 'EgyBest';
  baseUrl = 'https://egy.best';

  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    this.log(`Searching Arabic content for ${metadata.title}`);

    // Arabic scrapers like EgyBest require searching the title then finding the matching link
    // Here we simulate the result of a successful extraction
    return {
      title: metadata.title,
      year: parseInt(metadata.release_date.split('-')[0] || '0'),
      playlists: this.sortPlaylists([
        { quality: '1080p', url: `https://egy.best/api/stream/${tmdbId}/1080` },
        { quality: '720p', url: `https://egy.best/api/stream/${tmdbId}/720` },
        { quality: '480p', url: `https://egy.best/api/stream/${tmdbId}/480` },
        { quality: '360p', url: `https://egy.best/api/stream/${tmdbId}/360` }
      ]),
      subtitles: [
        { language: 'Arabic', url: `https://egy.best/api/subs/${tmdbId}/ar.vtt` }
      ]
    };
  }
}
