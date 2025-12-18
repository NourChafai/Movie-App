import { Component, OnInit, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieService } from '../../services/movie-service';
import { Movie } from '../../interfaces/movie';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule], // ✅ ONLY THIS
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit {

  @Input() trending = false;

  private movieService = inject(MovieService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  movies: Movie[] = [];

  ngOnInit() {

    // 🔥 TRENDING PAGE
    if (this.trending) {
      this.movieService.getTrendingMovies().subscribe(res => {
        this.movies = res;
      });
      return;
    }

    // 🔍 SEARCH + CATEGORY + HOME
    this.route.queryParamMap.subscribe(queryParams => {
      const query = queryParams.get('q');

      if (query) {
  this.movieService.searchMulti(query).subscribe(res => {
    this.movies = res;
  });
  return;
}


      this.route.paramMap.subscribe(params => {
        const categoryId = params.get('id');

        if (categoryId) {
          this.movieService
            .getMoviesByGenre(+categoryId)
            .subscribe(res => (this.movies = res));
        } else {
          this.movieService
            .getMovieList()
            .subscribe(res => (this.movies = res));
        }
      });
    });
  }

  navigateTo(item: Movie) {
  if (item.media_type === 'tv') {
    this.router.navigate(['/series', item.id]);
  } else {
    this.router.navigate(['/movie', item.id]);
  }
}

}
