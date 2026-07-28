import { Router, Request, Response } from 'express';
import { scrapers } from '../scrapers/scraper-registry';
import { cacheManager } from '../cache/cache-manager';
import { ExtractionResult, VideoData } from '../types';
import { tmdbClient } from '../utils/tmdb-client';
import { M3U8Generator } from '../parsers/m3u8-parser';
import { LinkValidator } from '../utils/link-validator';
import { getPlayerHtml } from './player';
import logger from '../utils/logger';
import pLimit from 'p-limit';
import axios from 'axios';

const router = Router();
const limit = pLimit(10); // Beast Mode: Increased concurrency

// Discovery API: Search for movies/TV shows by title
router.get('/search', async (req: Request, res: Response) => {
  const query = req.query.q as string;
  if (!query) return res.status(400).json({ success: false, error: 'Search query required' });

  try {
    const response = await axios.get(`https://api.themoviedb.org/3/search/multi`, {
      params: { 
        api_key: process.env.TMDB_API_KEY || '8d6d91941230817f7807d643736e8a74',
        query 
      }
    });
    res.json({ success: true, results: response.data.results });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Search failed' });
  }
});

// Master Playlist API: Returns a single M3U8 link that aggregates all sources
router.get('/master.m3u8', async (req: Request, res: Response) => {
  const tmdb_id = parseInt(req.query.tmdb_id as string);
  const type = req.query.type as 'movie' | 'tv';
  
  if (!tmdb_id || !type) return res.status(400).send('Missing params');

  try {
    const results = await Promise.allSettled(scrapers.map(s => s.search(tmdb_id, type)));
    const successful = results
      .filter((r): r is PromiseFulfilledResult<VideoData> => r.status === 'fulfilled')
      .map(r => r.value);

    const sources = successful.map((data, index) => ({ name: scrapers[index]?.name, data }));
    const masterM3U8 = M3U8Generator.generateMasterPlaylist(sources);
    
    res.setHeader('Content-Type', 'application/x-mpegURL');
    res.send(masterM3U8);
  } catch (error) {
    res.status(500).send('Failed to generate master playlist');
  }
});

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
      // Beast Mode: Deduplication & Validation Engine
      const uniqueSources: any[] = [];
      const seenUrls = new Set<string>();

      // Beast Mode: Precision Aggregation & Deduplication
      for (let i = 0; i < successful.length; i++) {
        const data = successful[i]!;
        const scraperName = scrapers[i]?.name || 'Unknown';
        
        // Clean and Deduplicate Playlists within this source
        const cleanedPlaylists = await LinkValidator.filterAndClean(data.playlists);
        const primaryUrl = cleanedPlaylists[0]?.url;

        if (primaryUrl && !seenUrls.has(primaryUrl)) {
          seenUrls.add(primaryUrl);
          uniqueSources.push({
            name: scraperName,
            rank: uniqueSources.length + 1,
            is_premium: uniqueSources.length === 0,
            quality_best: cleanedPlaylists[0]?.quality || 'Unknown',
            data: {
              title: data.title,
              year: data.year || 0,
              playlists: cleanedPlaylists,
              subtitles: data.subtitles
            }
          });
        }
      }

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

// Web Player: View the video directly in the browser
router.get('/play', (req: Request, res: Response) => {
  const url = req.query.url as string;
  const title = req.query.title as string || 'VidCore Stream';
  if (!url) return res.status(400).send('URL required');
  res.send(getPlayerHtml(url, title));
});

// HLS Proxy: Bypass CORS and Referer restrictions
router.get('/proxy', async (req: Request, res: Response) => {
  const url = req.query.url as string;
  if (!url) return res.status(400).send('URL required');

  try {
    const response = await axios.get(url, {
      responseType: 'stream',
      headers: {
        'User-Agent': 'Mozilla/5.0',
        'Referer': new URL(url).origin
      }
    });
    response.data.pipe(res);
  } catch (error) {
    res.status(500).send('Proxy failed');
  }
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
