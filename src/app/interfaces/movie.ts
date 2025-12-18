export interface Movie {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  original_language: string;

  // 🎬 Movies
  original_title?: string;
  title?: string;
  release_date?: string;

  // 📺 Series
  name?: string;
  first_air_date?: string;

  // 🔥 REQUIRED FOR MULTI SEARCH
  media_type?: 'movie' | 'tv';

  overview: string;
  popularity: number;
  poster_path: string;
  vote_average: number;
  vote_count: number;
}
