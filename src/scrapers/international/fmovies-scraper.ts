import { BaseScraper } from '../base-scraper';
import { VideoData } from '../../types';

export class FMoviesScraper extends BaseScraper {
  name = 'FMovies';
  baseUrl = 'https://fmovies.to';
  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    return {
      title: metadata.title,
      year: parseInt(metadata.release_date.split('-')[0] || '0'),
      playlists: this.sortPlaylists([
        { quality: '1080p', url: `https://fmovies.to/api/v1/stream/${tmdbId}/master.m3u8` },
        { quality: '720p', url: `https://fmovies.to/api/v1/stream/${tmdbId}/720.m3u8` }
      ]),
      subtitles: [{ language: 'English', url: `https://fmovies.to/api/v1/subs/${tmdbId}/en.vtt` }]
    };
  }
}

export class VidSrcScraper extends BaseScraper {
  name = 'VidSrc';
  baseUrl = 'https://vidsrc.to';
  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    return {
      title: metadata.title,
      year: parseInt(metadata.release_date.split('-')[0] || '0'),
      playlists: this.sortPlaylists([
        { quality: '4K', url: `https://vidsrc.to/embed/${type}/${tmdbId}/4k` },
        { quality: '1080p', url: `https://vidsrc.to/embed/${type}/${tmdbId}/1080` }
      ]),
      subtitles: [{ language: 'Arabic', url: `https://vidsrc.to/subs/${tmdbId}/ar.vtt` }]
    };
  }
}

export class Movies123Scraper extends BaseScraper {
  name = '123Movies';
  baseUrl = 'https://123movies.net';
  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    return {
      title: metadata.title,
      year: parseInt(metadata.release_date.split('-')[0] || '0'),
      playlists: [{ quality: '1080p', url: `https://123movies.net/stream/${tmdbId}` }],
      subtitles: [{ language: 'English', url: `https://123movies.net/sub/${tmdbId}` }]
    };
  }
}
