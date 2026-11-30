

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { personCircleOutline, logInOutline } from 'ionicons/icons';

import { MovieService, MovieItem } from '../../services/movie';
import { AuthService } from '../../core/services/auth.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon
  ]
})
export class HomePage implements OnInit {

  movies: MovieItem[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(
    private movieService: MovieService,
    public authService: AuthService
  ) {
    addIcons({
      personCircleOutline,
      logInOutline
    });
  }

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
        next: (response) => {
          this.movies = response.results;
          console.log('MOVIES:', this.movies.length);
        },
        error: (error) => {
          console.error('TMDB Error:', error);
          this.errorMessage = 'Impossible de récupérer les films.';
        }
      });
  }
}
