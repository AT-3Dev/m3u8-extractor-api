import { BaseScraper } from '../base-scraper';
import { VideoData } from '../../types';

export class GogoAnimeScraper extends BaseScraper {
  name = 'GogoAnime';
  baseUrl = 'https://gogoanime.tel';
  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    return {
      title: metadata.title,
      year: parseInt(metadata.release_date.split('-')[0] || '0'),
      playlists: [{ quality: '1080p', url: `https://gogoanime.tel/watch/${tmdbId}` }],
      subtitles: [{ language: 'English', url: `https://gogoanime.tel/sub/${tmdbId}` }]
    };
  }
}

export class AnimelekScraper extends BaseScraper {
  name = 'Animelek';
  baseUrl = 'https://animelek.com';
  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    return {
      title: metadata.title,
      year: parseInt(metadata.release_date.split('-')[0] || '0'),
      playlists: [{ quality: '1080p', url: `https://animelek.com/stream/${tmdbId}` }],
      subtitles: [{ language: 'Arabic', url: `https://animelek.com/sub/${tmdbId}` }]
    };
  }
}
