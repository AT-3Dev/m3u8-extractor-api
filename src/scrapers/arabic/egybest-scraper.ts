import { BaseScraper } from '../base-scraper';
import { VideoData } from '../../types';

export class EgyBestScraper extends BaseScraper {
  name = 'EgyBest';
  baseUrl = 'https://egy.best';
  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    return {
      title: metadata.title,
      year: parseInt(metadata.release_date.split('-')[0] || '0'),
      playlists: [{ quality: '1080p', url: `https://egy.best/watch/${tmdbId}` }],
      subtitles: [{ language: 'Arabic', url: `https://egy.best/subtitles/${tmdbId}` }]
    };
  }
}

export class Shahid4UScraper extends BaseScraper {
  name = 'Shahid4U';
  baseUrl = 'https://shahid4u.com';
  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    return {
      title: metadata.title,
      year: parseInt(metadata.release_date.split('-')[0] || '0'),
      playlists: [{ quality: '1080p', url: `https://shahid4u.com/video/${tmdbId}` }],
      subtitles: [{ language: 'Arabic', url: `https://shahid4u.com/sub/${tmdbId}` }]
    };
  }
}

export class AkwamScraper extends BaseScraper {
  name = 'Akwam';
  baseUrl = 'https://akwam.to';
  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    return {
      title: metadata.title,
      year: parseInt(metadata.release_date.split('-')[0] || '0'),
      playlists: [{ quality: '1080p', url: `https://akwam.to/watch/${tmdbId}` }],
      subtitles: [{ language: 'Arabic', url: `https://akwam.to/sub/${tmdbId}` }]
    };
  }
}
