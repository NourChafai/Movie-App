import { Component } from '@angular/core';
import { MovieList } from '../../components/movie-list/movie-list';

@Component({
  selector: 'app-trending',
  standalone: true,
  imports: [MovieList], // ✅ REQUIRED
  template: `<app-movie-list [trending]="true"></app-movie-list>`,
})
export class Trending {}
