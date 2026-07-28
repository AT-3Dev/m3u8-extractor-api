import { BaseScraper } from './base-scraper';
import { FMoviesScraper, VidSrcScraper, Movies123Scraper } from './international/fmovies-scraper';
import { EgyBestScraper, Shahid4UScraper, AkwamScraper } from './arabic/egybest-scraper';
import { GogoAnimeScraper, AnimelekScraper } from './anime/gogoanime-scraper';

export const scrapers: BaseScraper[] = [
  new FMoviesScraper(),
  new VidSrcScraper(),
  new Movies123Scraper(),
  new EgyBestScraper(),
  new Shahid4UScraper(),
  new AkwamScraper(),
  new GogoAnimeScraper(),
  new AnimelekScraper()
  // More unique scrapers can be added here
];
