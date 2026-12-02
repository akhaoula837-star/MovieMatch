

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';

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
import {
  personCircleOutline,
  logInOutline,
  heartOutline,
  filmOutline
} from 'ionicons/icons';

import { MovieService } from '../services/movie';
import { AuthService } from '../core/services/auth.service';
import { AdminService } from '../core/services/admin.service';
import { Movie } from '../models/movie.model';
interface HomeMovie {
  id: number;
  title: string;
  poster_path: string;
  source: 'tmdb' | 'admin';
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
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

  movies: HomeMovie[] = [];

  isLoading = false;
  errorMessage = '';

  constructor(
    private movieService: MovieService,
    public authService: AuthService,
    private adminService: AdminService
  ) {
   addIcons({
  personCircleOutline,
  logInOutline,
  heartOutline,
  filmOutline
});
  }

  ngOnInit() {
    this.loadPopularMovies();
  }

  async loadPopularMovies() {
    this.isLoading = true;
    this.errorMessage = '';

    let tmdbMovies: HomeMovie[] = [];
    let adminMovies: HomeMovie[] = [];

    // 1. Récupérer les films depuis TMDB
    try {
      const response: any = await firstValueFrom(
  this.movieService.getPopularMovies()
);

      tmdbMovies = response.results.map((movie: any) => ({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path || '',
        source: 'tmdb' as const
      }));

    } catch (error) {
      console.error('TMDB Error:', error);
      this.errorMessage = 'Impossible de récupérer les films TMDB.';
    }

    // 2. Récupérer les films ajoutés par Admin depuis Firestore
    try {
      const firebaseMovies: Movie[] =
        await this.adminService.getAdminMovies();

      adminMovies = firebaseMovies.map(movie => ({
        id: movie.id,
        title: movie.title,
        poster_path: movie.posterPath || '',
        source: 'admin' as const
      }));
console.log('FIREBASE RAW:', firebaseMovies);
console.log('ADMIN MOVIES:', adminMovies);
console.log('TMDB MOVIES:', tmdbMovies);
    } catch (error) {
      console.error('Firestore Movies Error:', error);
      if (!this.errorMessage) {
        this.errorMessage = 'Impossible de récupérer les films administrateur.';
      }
    }

    // 3. Combiner les deux listes sans doublons d'ID
    const adminIds = new Set(adminMovies.map(movie => movie.id));

    this.movies = [
      ...adminMovies,
      ...tmdbMovies.filter(movie => !adminIds.has(movie.id))
    ];

    console.log('ADMIN MOVIES:', adminMovies.length);
    console.log('TMDB MOVIES:', tmdbMovies.length);
    console.log('TOTAL MOVIES:', this.movies.length);

    this.isLoading = false;
  }
}
