import { VideoData, TMDBMetadata } from '../types';
import { tmdbClient } from '../utils/tmdb-client';
import { RequestHandler } from '../proxy/request-handler';
import logger from '../utils/logger';

export abstract class BaseScraper {
  abstract name: string;
  abstract baseUrl: string;

  abstract search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData>;

  protected async getTMDBMetadata(tmdbId: number, type: 'movie' | 'tv'): Promise<TMDBMetadata> {
    const metadata = await tmdbClient.getMetadata(tmdbId, type);
    if (!metadata) {
      throw new Error(`Could not fetch metadata for TMDB ID ${tmdbId}`);
    }
    return metadata;
  }

  protected async fetchHtml(url: string): Promise<string> {
    return await RequestHandler.fetch(url);
  }

  protected delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  protected log(message: string, level: 'info' | 'warn' | 'error' = 'info') {
    logger[level](`[${this.name}] ${message}`);
  }
}
