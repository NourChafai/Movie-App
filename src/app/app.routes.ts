import { Routes } from '@angular/router';
import { MovieList } from './components/movie-list/movie-list';
import { MovieCard } from './components/movie-card/movie-card';
import { Wishlist } from './components/wishlist/wishlist';
import { Trending } from './pages/trending/trending';
import { Categories } from './pages/categories/categories';
import { SeriesList } from './components/series-list/series-list';
import { SeriesCard } from './components/series-card/series-card';


export const routes: Routes = [
  { path: '', component: MovieList },
  { path: 'trending', component: Trending },
  { path: 'categories', component: Categories },
  { path: 'categories/:id', component: MovieList },
  { path: 'wishlist', component: Wishlist },
  { path: 'movie/:id', component: MovieCard },
  { path: 'series', component: SeriesList },
  { path: 'series/:id', component: SeriesCard },
  { path: '**', redirectTo: '' },
];
