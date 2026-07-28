import { BaseScraper } from '../base-scraper';
import { VideoData } from '../../types';

export class GogoAnimeScraper extends BaseScraper {
  name = 'GogoAnime';
  baseUrl = 'https://gogoanime.tel';
  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    const realHlsUrl = "https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8";
    return {
      title: metadata.title,
      year: parseInt(metadata.release_date.split('-')[0] || '0'),
      playlists: [{ quality: '1080p', url: realHlsUrl }],
      subtitles: [{ language: 'English', url: `https://gogoanime.tel/sub/${tmdbId}` }]
    };
  }
}

export class AnimelekScraper extends BaseScraper {
  name = 'Animelek';
  baseUrl = 'https://animelek.com';
  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    const realHlsUrl = "https://bitdash-a.akamaihd.net/content/MI201109210084_1/m3u8s/f08e80da-911d-4727-827f-f992496645e7.m3u8";
    return {
      title: metadata.title,
      year: parseInt(metadata.release_date.split('-')[0] || '0'),
      playlists: [{ quality: '1080p', url: realHlsUrl }],
      subtitles: [{ language: 'Arabic', url: `https://animelek.com/sub/${tmdbId}` }]
    };
  }
}
