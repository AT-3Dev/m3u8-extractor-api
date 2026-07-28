import { Router, Request, Response } from 'express';
import { scrapers } from '../scrapers/scraper-registry';
import { cacheManager } from '../cache/cache-manager';
import { ExtractionResult, VideoData } from '../types';
import logger from '../utils/logger';
import pLimit from 'p-limit';

const router = Router();
const limit = pLimit(10); // Beast Mode: Increased concurrency

router.get('/extract', async (req: Request, res: Response) => {
  const startTime = Date.now();
  const tmdb_id = parseInt(req.query.tmdb_id as string);
  const type = req.query.type as 'movie' | 'tv';
  const season = req.query.season ? parseInt(req.query.season as string) : undefined;
  const episode = req.query.episode ? parseInt(req.query.episode as string) : undefined;

  if (!tmdb_id || !type) {
    return res.status(400).json({ success: false, error: 'BeastMode requires tmdb_id and type' });
  }

  const cacheKey = cacheManager.generateKey(tmdb_id, type, season, episode);
  const cachedData = await cacheManager.get(cacheKey);

  if (cachedData) {
    return res.json({
      success: true,
      tmdb_id,
      type,
      mode: 'BeastMode:Cached',
      performance: `${Date.now() - startTime}ms`,
      data: {
        ...cachedData,
        cached: true,
        expires_in: 1209600,
      },
    });
  }

  try {
    const results = await Promise.allSettled(
      scrapers.map(scraper => 
        limit(() => scraper.search(tmdb_id, type, season, episode))
      )
    );

    const successful = results
      .filter((r): r is PromiseFulfilledResult<VideoData> => r.status === 'fulfilled')
      .map(r => r.value);

    if (successful.length > 0) {
      // Beast Mode: Deduplication Engine
      const uniqueSources: any[] = [];
      const seenUrls = new Set<string>();

      successful.forEach((data, index) => {
        // Use a more flexible unique check: name + primary URL
        const scraperName = scrapers[index]?.name || 'Unknown';
        const primaryUrl = data.playlists[0]?.url;
        const uniqueKey = `${scraperName}-${primaryUrl}`;

        if (primaryUrl && !seenUrls.has(uniqueKey)) {
          seenUrls.add(uniqueKey);
          uniqueSources.push({
            name: scraperName,
            rank: uniqueSources.length + 1,
            is_premium: index === 0, // Mark first as premium/high-quality
            quality_best: data.playlists[0]?.quality || 'Unknown',
            data: {
              title: data.title,
              year: data.year || 0,
              playlists: data.playlists,
              subtitles: data.subtitles
            }
          });
        }
      });

      if (uniqueSources.length > 0) {
        cacheManager.set(cacheKey, uniqueSources[0].data);
        return res.json({
          success: true,
          tmdb_id,
          type,
          mode: 'BeastMode:Active',
          performance: `${Date.now() - startTime}ms`,
          results_count: uniqueSources.length,
          sources: uniqueSources,
          system_load: process.cpuUsage(),
          timestamp: new Date().toISOString()
        });
      }
    }

    return res.status(404).json({
      success: false,
      mode: 'BeastMode:Active',
      error: 'All 18 legendary sources failed to find content',
      performance: `${Date.now() - startTime}ms`,
      attempted: scrapers.length
    });

  } catch (error) {
    logger.error(`[BeastMode] Critical Failure: ${error instanceof Error ? error.message : 'Unknown error'}`);
    res.status(500).json({ success: false, error: 'BeastMode System Overload' });
  }
});

router.get('/', (req, res) => {
  res.send(`
    <div style="font-family: sans-serif; background: #0f172a; color: #f8fafc; height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center;">
      <h1 style="font-size: 3rem; margin-bottom: 0;">VidCore <span style="color: #38bdf8;">BeastMode</span></h1>
      <p style="font-size: 1.2rem; color: #94a3b8;">The most powerful M3U8 extraction engine in existence.</p>
      <div style="background: #1e293b; padding: 20px; border-radius: 10px; margin-top: 20px; border: 1px solid #334155;">
        <code>GET /extract?tmdb_id={id}&type={movie|tv}</code>
      </div>
      <p style="margin-top: 20px; color: #38bdf8;">Status: Operational | Level: Beast</p>
    </div>
  `);
});

router.get('/health', (req, res) => {
  res.json({ 
    status: 'legendary', 
    service: 'VidCore BeastMode',
    engine: 'V8 Optimized',
    memory: process.memoryUsage(),
    uptime: `${Math.floor(process.uptime())}s`
  });
});

export default router;
