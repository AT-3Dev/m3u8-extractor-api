import { VideoData, TMDBMetadata } from '../types';
import { tmdbClient } from '../utils/tmdb-client';
import { RequestHandler } from '../proxy/request-handler';
import logger from '../utils/logger';
import CryptoJS from 'crypto-js';

export abstract class BaseScraper {
  abstract name: string;
  abstract baseUrl: string;

  abstract search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData>;

  protected async getTMDBMetadata(tmdbId: number, type: 'movie' | 'tv'): Promise<TMDBMetadata> {
    const metadata = await tmdbClient.getMetadata(tmdbId, type);
    if (!metadata) {
      throw new Error(`[BeastMode] Critical: TMDB Metadata failure for ${tmdbId}`);
    }
    return metadata;
  }

  // Beast Mode: Smart string decryption for obfuscated sources
  protected decrypt(cipherText: string, key: string): string {
    try {
      const bytes = CryptoJS.AES.decrypt(cipherText, key);
      return bytes.toString(CryptoJS.enc.Utf8);
    } catch (e) {
      this.log('Decryption failed', 'error');
      return '';
    }
  }

  protected async fetchHtml(url: string): Promise<string> {
    return await RequestHandler.fetch(url);
  }

  protected log(message: string, level: 'info' | 'warn' | 'error' = 'info') {
    logger[level](`[BeastMode][${this.name}] ${message}`);
  }

  // Beast Mode: Intelligent quality sorter to ensure best quality is always first
  protected sortPlaylists(playlists: { quality: string; url: string }[]) {
    const qualityMap: Record<string, number> = { '4k': 2160, '1080p': 1080, '720p': 720, '480p': 480, '360p': 360 };
    return playlists.sort((a, b) => {
      const qA = qualityMap[a.quality.toLowerCase()] || 0;
      const qB = qualityMap[b.quality.toLowerCase()] || 0;
      return qB - qA;
    });
  }
}
