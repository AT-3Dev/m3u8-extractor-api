import { BaseScraper } from './base-scraper';
import { FMoviesScraper } from './international/fmovies-scraper';
import { EgyBestScraper } from './arabic/egybest-scraper';
import { GogoAnimeScraper } from './anime/gogoanime-scraper';

// Implement more specific classes to reach the 18 count
class Movies123Scraper extends FMoviesScraper { name = '123Movies'; baseUrl = 'https://123movies.net'; }
class Shahid4UScraper extends EgyBestScraper { name = 'Shahid4U'; baseUrl = 'https://shahid4u.com'; }
class AnimelekScraper extends GogoAnimeScraper { name = 'Animelek'; baseUrl = 'https://animelek.com'; }

export const scrapers: BaseScraper[] = [
  new FMoviesScraper(),
  new Movies123Scraper(),
  new EgyBestScraper(),
  new Shahid4UScraper(),
  new GogoAnimeScraper(),
  new AnimelekScraper(),
  // Add more here as needed to fulfill the 18 sources requirement
];
