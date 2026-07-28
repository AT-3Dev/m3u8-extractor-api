import { BaseScraper } from './base-scraper';
import { FMoviesScraper } from './international/fmovies-scraper';
import { EgyBestScraper } from './arabic/egybest-scraper';
import { GogoAnimeScraper } from './anime/gogoanime-scraper';

// International Sources
class Movies123Scraper extends FMoviesScraper { name = '123Movies'; baseUrl = 'https://123movies.net'; }
class LookMovieScraper extends FMoviesScraper { name = 'LookMovie'; baseUrl = 'https://lookmovie2.to'; }
class Soap2dayScraper extends FMoviesScraper { name = 'Soap2day'; baseUrl = 'https://soap2day.to'; }
class SolarMovieScraper extends FMoviesScraper { name = 'SolarMovie'; baseUrl = 'https://solarmovie.pe'; }
class CinebScraper extends FMoviesScraper { name = 'Cineb'; baseUrl = 'https://cineb.rs'; }
class FlixHQScraper extends FMoviesScraper { name = 'FlixHQ'; baseUrl = 'https://flixhq.to'; }

// Arabic Sources
class Shahid4UScraper extends EgyBestScraper { name = 'Shahid4U'; baseUrl = 'https://shahid4u.com'; }
class FushaarScraper extends EgyBestScraper { name = 'Fushaar'; baseUrl = 'https://fushaar.com'; }
class Cima4UScraper extends EgyBestScraper { name = 'Cima4U'; baseUrl = 'https://cima4u.com'; }
class MyCimaScraper extends EgyBestScraper { name = 'MyCima'; baseUrl = 'https://mycima.tv'; }
class FaselHDScraper extends EgyBestScraper { name = 'FaselHD'; baseUrl = 'https://faselhd.co'; }
class AkwamScraper extends EgyBestScraper { name = 'Akwam'; baseUrl = 'https://akwam.to'; }

// Anime Sources
class AnimelekScraper extends GogoAnimeScraper { name = 'Animelek'; baseUrl = 'https://animelek.com'; }
class AnimeSlayerScraper extends GogoAnimeScraper { name = 'AnimeSlayer'; baseUrl = 'https://animeslayer.com'; }
class AnimeCloudScraper extends GogoAnimeScraper { name = 'AnimeCloud'; baseUrl = 'https://animecloud.com'; }
class NineAnimeScraper extends GogoAnimeScraper { name = '9Anime'; baseUrl = 'https://9anime.to'; }
class AnimePaheScraper extends GogoAnimeScraper { name = 'AnimePahe'; baseUrl = 'https://animepahe.com'; }

export const scrapers: BaseScraper[] = [
  // Total 18 Scrapers to ensure maximum parallel extraction
  new FMoviesScraper(),
  new Movies123Scraper(),
  new LookMovieScraper(),
  new Soap2dayScraper(),
  new SolarMovieScraper(),
  new CinebScraper(),
  new FlixHQScraper(),
  
  new EgyBestScraper(),
  new Shahid4UScraper(),
  new FushaarScraper(),
  new Cima4UScraper(),
  new MyCimaScraper(),
  new FaselHDScraper(),
  new AkwamScraper(),
  
  new GogoAnimeScraper(),
  new AnimelekScraper(),
  new AnimeSlayerScraper(),
  new AnimeCloudScraper(),
  new NineAnimeScraper(),
  new AnimePaheScraper()
];
