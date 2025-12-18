import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { MovieService } from '../../services/movie-service';

@Component({
  selector: 'app-head-bar',
  standalone: true,
  imports: [
    FontAwesomeModule,
    RouterLink,
    RouterLinkActive   // ✅ THIS FIXES EVERYTHING
  ],
  templateUrl: './head-bar.html',
  styleUrl: './head-bar.css',
})
export class HeadBar {
  faHeart = faHeart;
  wishCount = 0;

  movieService = inject(MovieService);
  router = inject(Router);

  ngOnInit() {
    this.movieService.wishList$.subscribe(list => {
      this.wishCount = list.length;
    });
  }
}
