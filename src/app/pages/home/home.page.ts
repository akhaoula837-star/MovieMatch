
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

import { MovieService, MovieItem } from '../../services/movie';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule
  ],
})
export class HomePage implements OnInit {

  movies: MovieItem[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(private movieService: MovieService) {}

  ngOnInit() {
    this.loadPopularMovies();
  }

  
loadPopularMovies() {
  this.isLoading = true;
  this.errorMessage = '';

  this.movieService.getPopularMovies()
    .pipe(
      finalize(() => {
        this.isLoading = false;
        console.log('FINALIZE:', this.isLoading);
        console.log('MOVIES COUNT:', this.movies.length);
      })
    )
    .subscribe({

      // HOUNI FAMMA NEXT
      next: (response) => {
        this.movies = response.results;
        console.log('MOVIES:', this.movies.length);
      },

      // HOUNI FAMMA ERROR
      error: (error) => {
        console.error('TMDB Error:', error);
        this.errorMessage = 'Impossible de récupérer les films.';
      }

    });
}
}