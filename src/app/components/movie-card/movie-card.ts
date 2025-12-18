import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie-service';
import { Movie } from '../../interfaces/movie';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
})
export class MovieCard implements OnInit {

  private route = inject(ActivatedRoute);
  private movieService = inject(MovieService);

  movie!: Movie;
  buttonDisabled = false;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.movieService.getMovieById(id).subscribe(res => {
      this.movie = res;

      // ✅ Disable button if already in wishlist
      this.buttonDisabled = this.movieService.wishList
        .some(m => m.id === this.movie.id);
    });
  }

  addToWishList(movie: Movie) {
    this.movieService.addToWishList(movie);
    this.buttonDisabled = true;
  }
}
