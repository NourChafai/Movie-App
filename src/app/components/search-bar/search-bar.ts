import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { MovieService } from '../../services/movie-service';
import { Movie } from '../../interfaces/movie';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {

  faMagnifyingGlass = faMagnifyingGlass;

  router = inject(Router);
  movieService = inject(MovieService);


  updateMovieList(query: string) {
  if (!query.trim()) {
    this.router.navigate(['/']);
    return;
  }

  this.router.navigate(['/'], {
    queryParams: { q: query }
  });
}

}
