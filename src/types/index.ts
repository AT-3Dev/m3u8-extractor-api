export interface Playlist {
  quality: string;
  url: string;
}

export interface Subtitle {
  language: string;
  url: string;
}

export interface VideoData {
  title: string;
  year?: number;
  playlists: Playlist[];
  subtitles: Subtitle[];
}

export interface ExtractionResult {
  success: boolean;
  tmdb_id: number;
  type: 'movie' | 'tv';
  source?: string;
  data?: VideoData & {
    cached: boolean;
    expires_in: number;
  };
  error?: string;
  attempted_sources?: string[];
}

export interface TMDBMetadata {
  title: string;
  release_date: string;
  original_language: string;
}
