import { LRUCache } from 'lru-cache';
import axios from 'axios';
import { VideoData } from '../types';
import logger from '../utils/logger';

interface CacheEntry {
  data: VideoData;
  timestamp: number;
  expiresAt: number;
}

export class CacheManager {
  private cache: LRUCache<string, CacheEntry>;
  private readonly TTL = parseInt(process.env.CACHE_TTL_DAYS || '14') * 24 * 60 * 60 * 1000;

  constructor() {
    this.cache = new LRUCache<string, CacheEntry>({
      max: 500,
      ttl: this.TTL,
    });
  }

  async get(key: string): Promise<VideoData | null> {
    const entry = this.cache.get(key);
    if (!entry) return null;

    // Validate URL (HEAD request)
    try {
      const firstUrl = entry.data.playlists[0]?.url;
      if (firstUrl) {
        const response = await axios.head(firstUrl, { timeout: 5000 });
        if (response.status >= 400) {
          this.cache.delete(key);
          return null;
        }
      }
    } catch (error) {
      logger.warn(`Cache validation failed for ${key}: ${error instanceof Error ? error.message : 'Unknown error'}`);
      this.cache.delete(key);
      return null;
    }

    return entry.data;
  }

  set(key: string, data: VideoData): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      expiresAt: Date.now() + this.TTL,
    });
  }

  generateKey(tmdbId: number, type: string, season?: number, episode?: number): string {
    return `${type}_${tmdbId}${season ? `_s${season}` : ''}${episode ? `_e${episode}` : ''}`;
  }
}

export const cacheManager = new CacheManager();
