import { Component, inject } from '@angular/core';
import { MovieService } from '../../services/movie-service';
import { Router } from '@angular/router';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { Movie } from '../../interfaces/movie';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [NgFor, NgIf, AsyncPipe],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
})
export class Wishlist {

  movieService = inject(MovieService);
  router = inject(Router);

  removeMovie(id: number) {
    this.movieService.removeFromWishList(id);
  }

  openMovie(item: Movie) {
    // 🔥 CRITICAL FIX: route based on media type
    if (item.media_type === 'tv') {
      this.router.navigate(['/series', item.id]);
    } else {
      this.router.navigate(['/movie', item.id]);
    }
  }
}
