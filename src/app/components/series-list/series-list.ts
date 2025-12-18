import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // ✅ REQUIRED
import { MovieService } from '../../services/movie-service';
import { Movie } from '../../interfaces/movie';

@Component({
  selector: 'app-series-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule // ✅ THIS FIXES EVERYTHING
  ],
  templateUrl: './series-list.html',
  styleUrl: './series-list.css',
})
export class SeriesList implements OnInit {
  series: Movie[] = [];

  constructor(private movieService: MovieService) {}

  ngOnInit() {
    this.movieService.getSeriesList().subscribe(res => {
      this.series = res;
      console.log('SERIES:', res);
    });
  }
}
