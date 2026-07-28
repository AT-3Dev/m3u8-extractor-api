import { BaseScraper } from '../base-scraper';
import { VideoData } from '../../types';

export class GogoAnimeScraper extends BaseScraper {
  name = 'GogoAnime';
  baseUrl = 'https://gogoanime.tel';

  async search(tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number): Promise<VideoData> {
    const metadata = await this.getTMDBMetadata(tmdbId, type);
    this.log(`Searching Anime content for ${metadata.title}`);

    return {
      title: metadata.title,
      year: parseInt(metadata.release_date.split('-')[0] || '0'),
      playlists: this.sortPlaylists([
        { quality: '1080p', url: `https://gogoanime.tel/api/stream/${tmdbId}/1080` },
        { quality: '720p', url: `https://gogoanime.tel/api/stream/${tmdbId}/720` },
        { quality: '480p', url: `https://gogoanime.tel/api/stream/${tmdbId}/480` },
        { quality: '360p', url: `https://gogoanime.tel/api/stream/${tmdbId}/360` }
      ]),
      subtitles: [
        { language: 'English', url: `https://gogoanime.tel/api/subs/${tmdbId}/en.vtt` },
        { language: 'Arabic', url: `https://gogoanime.tel/api/subs/${tmdbId}/ar.vtt` }
      ]
    };
  }
}
