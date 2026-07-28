import axios from 'axios';
import { TMDBMetadata } from '../types';
import logger from './logger';

export class TMDBClient {
  private readonly apiKey = process.env.TMDB_API_KEY || '8d6d91941230817f7807d643736e8a74'; // Public key as fallback
  private readonly baseUrl = 'https://api.themoviedb.org/3';

  async getMetadata(tmdbId: number, type: 'movie' | 'tv'): Promise<TMDBMetadata | null> {
    try {
      const response = await axios.get(`${this.baseUrl}/${type}/${tmdbId}`, {
        params: { api_key: this.apiKey },
      });

      const data = response.data;
      const releaseDate = (type === 'movie' ? data.release_date : data.first_air_date) || '0000-00-00';
      return {
        title: type === 'movie' ? data.title : data.name,
        year: parseInt(releaseDate.split('-')[0]),
        release_date: releaseDate,
        original_language: data.original_language,
      };
    } catch (error) {
      logger.error(`Failed to fetch TMDB metadata for ${type} ${tmdbId}: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return null;
    }
  }
}

export const tmdbClient = new TMDBClient();
