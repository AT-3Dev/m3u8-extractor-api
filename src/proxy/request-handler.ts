import axios, { AxiosRequestConfig } from 'axios';
import logger from '../utils/logger';

const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0',
];

export class RequestHandler {
  static getRandomUserAgent(): string {
    return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)] || USER_AGENTS[0]!;
  }

  static async fetch(url: string, options: AxiosRequestConfig = {}, maxRetries = 3): Promise<any> {
    for (let i = 0; i < maxRetries; i++) {
      try {
        const response = await axios({
          url,
          ...options,
          headers: {
            'User-Agent': this.getRandomUserAgent(),
            ...options.headers,
          },
          timeout: options.timeout || 15000,
        });
        return response.data;
      } catch (error) {
        if (i === maxRetries - 1) {
          logger.error(`Request failed for ${url} after ${maxRetries} retries: ${error instanceof Error ? error.message : 'Unknown error'}`);
          throw error;
        }
        const delay = Math.pow(2, i) * 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
}
