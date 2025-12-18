import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Movie } from '../interfaces/movie';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private http = inject(HttpClient);
  private apiKey = environment.apiKey;

  // ================= WISHLIST =================

  private wishListSubject = new BehaviorSubject<Movie[]>([]);
  wishList$ = this.wishListSubject.asObservable();

  constructor() {
    const saved = localStorage.getItem('wishlist');
    if (saved) {
      this.wishListSubject.next(JSON.parse(saved));
    }
  }

  get wishList(): Movie[] {
    return this.wishListSubject.value;
  }

  addToWishList(movie: Movie) {
    if (this.wishList.find(m => m.id === movie.id)) return;

    const updated = [...this.wishList, movie];
    this.wishListSubject.next(updated);
    localStorage.setItem('wishlist', JSON.stringify(updated));
  }

  removeFromWishList(id: number) {
    const updated = this.wishList.filter(m => m.id !== id);
    this.wishListSubject.next(updated);
    localStorage.setItem('wishlist', JSON.stringify(updated));
  }

  // ================= MOVIES =================

  getMovieList(): Observable<Movie[]> {
    return this.http
      .get<{ results: Movie[] }>(
        `https://api.themoviedb.org/3/movie/now_playing?api_key=${this.apiKey}`
      )
      .pipe(map(res => res.results));
  }

  getTrendingMovies(): Observable<Movie[]> {
    return this.http
      .get<{ results: Movie[] }>(
        `https://api.themoviedb.org/3/trending/movie/week?api_key=${this.apiKey}`
      )
      .pipe(map(res => res.results));
  }

  getMovieById(id: number): Observable<Movie> {
    return this.http.get<Movie>(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${this.apiKey}`
    );
  }

  getGenres(): Observable<any[]> {
    return this.http
      .get<{ genres: any[] }>(
        `https://api.themoviedb.org/3/genre/movie/list?api_key=${this.apiKey}`
      )
      .pipe(map(res => res.genres));
  }

  getMoviesByGenre(genreId: number): Observable<Movie[]> {
    return this.http
      .get<{ results: Movie[] }>(
        `https://api.themoviedb.org/3/discover/movie?api_key=${this.apiKey}&with_genres=${genreId}`
      )
      .pipe(map(res => res.results));
  }

  // ================= SERIES (TV) =================

getTvSeries(): Observable<Movie[]> {
  return this.http
    .get<{ results: Movie[] }>(
      `https://api.themoviedb.org/3/tv/popular?api_key=${this.apiKey}`
    )
    .pipe(map(res => res.results));
}

getTrendingTvSeries(): Observable<Movie[]> {
  return this.http
    .get<{ results: Movie[] }>(
      `https://api.themoviedb.org/3/trending/tv/week?api_key=${this.apiKey}`
    )
    .pipe(map(res => res.results));
}

getTvById(id: number): Observable<Movie> {
  return this.http.get<Movie>(
    `https://api.themoviedb.org/3/tv/${id}?api_key=${this.apiKey}`
  );
}
getSeriesList() {
  return this.http
    .get<{ results: Movie[] }>(
      `https://api.themoviedb.org/3/tv/popular?api_key=${this.apiKey}`
    )
    .pipe(map(res => res.results));
}
// ================= MULTI SEARCH (MOVIES + SERIES) =================

searchMulti(query: string): Observable<Movie[]> {
  return this.http
    .get<{ results: Movie[] }>(
      `https://api.themoviedb.org/3/search/multi?api_key=${this.apiKey}&query=${query}`
    )
    .pipe(
      map(res =>
        res.results.filter(
          item =>
            item.media_type === 'movie' ||
            item.media_type === 'tv'
        )
      )
    );
}


}
