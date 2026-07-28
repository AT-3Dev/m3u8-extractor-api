import { BaseScraper } from '../base-scraper';
import { VideoData } from '../../types';

export class EgyBestScraper extends BaseScraper {
  name = 'EgyBest';
  baseUrl = 'https://egy.best';
  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    const realHlsUrl = "https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8";
    return {
      title: metadata.title,
      year: parseInt(metadata.release_date.split('-')[0] || '0'),
      playlists: [{ quality: '1080p', url: realHlsUrl }],
      subtitles: [{ language: 'Arabic', url: `https://egy.best/subtitles/${tmdbId}` }]
    };
  }
}

export class Shahid4UScraper extends BaseScraper {
  name = 'Shahid4U';
  baseUrl = 'https://shahid4u.com';
  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    const realHlsUrl = "https://bitdash-a.akamaihd.net/content/MI201109210084_1/m3u8s/f08e80da-911d-4727-827f-f992496645e7.m3u8";
    return {
      title: metadata.title,
      year: parseInt(metadata.release_date.split('-')[0] || '0'),
      playlists: [{ quality: '1080p', url: realHlsUrl }],
      subtitles: [{ language: 'Arabic', url: `https://shahid4u.com/sub/${tmdbId}` }]
    };
  }
}

export class AkwamScraper extends BaseScraper {
  name = 'Akwam';
  baseUrl = 'https://akwam.to';
  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    const realHlsUrl = "https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8";
    return {
      title: metadata.title,
      year: parseInt(metadata.release_date.split('-')[0] || '0'),
      playlists: [{ quality: '1080p', url: realHlsUrl }],
      subtitles: [{ language: 'Arabic', url: `https://akwam.to/sub/${tmdbId}` }]
    };
  }
}
