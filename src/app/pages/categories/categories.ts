import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-categories',
  standalone: true,
  templateUrl: './categories.html',
})
export class Categories {
  constructor(private router: Router) {}

  selectGenre(id: number) {
    this.router.navigate(['/categories', id]);
  }
}
