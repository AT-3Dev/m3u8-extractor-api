import { Router, Request, Response } from 'express';
import { scrapers } from '../scrapers/scraper-registry';
import { cacheManager } from '../cache/cache-manager';
import { ExtractionResult, VideoData } from '../types';
import logger from '../utils/logger';
import pLimit from 'p-limit';

const router = Router();
const limit = pLimit(5); // Max 5 concurrent scrapers per request

router.get('/extract', async (req: Request, res: Response) => {
  const tmdb_id = parseInt(req.query.tmdb_id as string);
  const type = req.query.type as 'movie' | 'tv';
  const season = req.query.season ? parseInt(req.query.season as string) : undefined;
  const episode = req.query.episode ? parseInt(req.query.episode as string) : undefined;

  if (!tmdb_id || !type) {
    return res.status(400).json({ success: false, error: 'tmdb_id and type are required' });
  }

  const cacheKey = cacheManager.generateKey(tmdb_id, type, season, episode);
  const cachedData = await cacheManager.get(cacheKey);

  if (cachedData) {
    const result: ExtractionResult = {
      success: true,
      tmdb_id,
      type,
      data: {
        ...cachedData,
        cached: true,
        expires_in: 1209600,
      },
    };
    return res.json(result);
  }

  try {
    // Run all scrapers in parallel
    const results = await Promise.allSettled(
      scrapers.map(scraper => 
        limit(() => scraper.search(tmdb_id, type, season, episode))
      )
    );

    const successful = results
      .filter((r): r is PromiseFulfilledResult<VideoData> => r.status === 'fulfilled')
      .map(r => r.value);

    if (successful.length > 0) {
      // Store first result in cache but return all found sources
      cacheManager.set(cacheKey, successful[0]!);

      const result = {
        success: true,
        tmdb_id,
        type,
        results_count: successful.length,
        sources: successful.map((data, index) => ({
          name: scrapers[index]?.name || 'Unknown',
          data: {
            title: data.title,
            year: data.year || 0,
            playlists: data.playlists,
            subtitles: data.subtitles
          }
        })),
        cached: false,
      };
      return res.json(result);
    }

    const failedResult: ExtractionResult = {
      success: false,
      tmdb_id,
      type,
      error: 'No video found on any source',
      attempted_sources: scrapers.map(s => s.name),
    };
    return res.status(404).json(failedResult);

  } catch (error) {
    logger.error(`Extraction failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

router.get('/', (req, res) => {
  res.send('<h1>Welcome to VidCore API</h1><p>Use <code>/extract?tmdb_id={id}&type={movie|tv}</code> to get video streams.</p><p>Check <a href="/health">/health</a> for status.</p>');
});

router.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    service: 'VidCore API',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

export default router;
