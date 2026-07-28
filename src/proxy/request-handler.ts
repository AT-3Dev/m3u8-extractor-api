import axios, { AxiosRequestConfig } from 'axios';
import logger from '../utils/logger';
import crypto from 'crypto';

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

  // Beast Mode: Generate dynamic headers to mimic real browsers perfectly
  static generateDynamicHeaders(url: string) {
    const domain = new URL(url).hostname;
    return {
      'User-Agent': this.getRandomUserAgent(),
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.9,ar;q=0.8',
      'Referer': `https://${domain}/`,
      'Origin': `https://${domain}`,
      'Sec-Fetch-Dest': 'document',
      'Sec-Fetch-Mode': 'navigate',
      'Sec-Fetch-Site': 'none',
      'Sec-Fetch-User': '?1',
      'Upgrade-Insecure-Requests': '1',
      'X-Requested-With': 'XMLHttpRequest',
      'Cache-Control': 'max-age=0',
    };
  }

  static async fetch(url: string, options: AxiosRequestConfig = {}, maxRetries = 5): Promise<any> {
    for (let i = 0; i < maxRetries; i++) {
      try {
        const response = await axios({
          url,
          ...options,
          headers: {
            ...this.generateDynamicHeaders(url),
            ...options.headers,
          },
          timeout: options.timeout || 20000,
          validateStatus: (status) => status < 500, // Handle 404s and 403s gracefully for custom logic
        });

        if (response.status === 403 || response.status === 429) {
          throw new Error(`Rate limited or blocked (Status: ${response.status})`);
        }

        return response.data;
      } catch (error) {
        const isLastRetry = i === maxRetries - 1;
        const delay = Math.pow(2, i) * 1000 + Math.random() * 1000; // Exponential backoff with jitter
        
        logger.warn(`[BeastMode] Retry ${i + 1}/${maxRetries} for ${url} due to: ${error instanceof Error ? error.message : 'Unknown error'}`);
        
        if (isLastRetry) {
          logger.error(`[BeastMode] Request failed permanently for ${url}`);
          throw error;
        }
        
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
}
