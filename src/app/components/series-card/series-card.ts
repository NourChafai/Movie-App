import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie-service';
import { Movie } from '../../interfaces/movie';

@Component({
  selector: 'app-series-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './series-card.html',
  styleUrls: ['./series-card.css'],
})
export class SeriesCard implements OnInit {

  private route = inject(ActivatedRoute);
  private movieService = inject(MovieService);

  series!: Movie;
  buttonDisabled = false;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.movieService.getTvById(id).subscribe(res => {
      // 🔥 IMPORTANT: normalize series to Movie interface
      this.series = {
        ...res,           
        media_type: 'tv',
        title: res.name,              // normalize for wishlist UI
        release_date: res.first_air_date,
      };

      // ✅ Disable if already in wishlist
      this.buttonDisabled = this.movieService.wishList
        .some(item => item.id === this.series.id);
    });
  }

  addToWishList(series: Movie) {
    this.movieService.addToWishList(series);
    this.buttonDisabled = true;
  }
}
