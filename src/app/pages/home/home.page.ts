
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core'; //changeDetectorRef est utilisé pour forcer la détection des changements dans Angular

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

import {
  personCircleOutline,
  logInOutline,
  heartOutline
} from 'ionicons/icons';

import { firstValueFrom } from 'rxjs';

import {
  MovieService,
  MovieItem
} from '../../services/movie';

import { AuthService } from '../../core/services/auth.service';
import { AdminService } from '../../core/services/admin.service';
import { Movie } from '../../models/movie.model';

// Format commun pour afficher les films dans Home
interface HomeMovie {
  id: number;
  title: string;
  poster_path: string | null;
  source: 'tmdb' | 'admin';
}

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

  movies: HomeMovie[] = [];

  isLoading = false;
  errorMessage = '';

  constructor(
    private movieService: MovieService,
    public authService: AuthService,
    private adminService: AdminService,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({
      personCircleOutline,
      logInOutline,
      heartOutline
    });
  }

  ngOnInit(): void {
    this.loadPopularMovies();
  }

  async loadPopularMovies(): Promise<void> {

    this.isLoading = true;
    this.errorMessage = '';

    let tmdbMovies: HomeMovie[] = [];
    let adminMovies: HomeMovie[] = [];

    // 1. Récupérer les films depuis TMDB
    try {

      const response = await firstValueFrom(
        this.movieService.getPopularMovies()
      );

      tmdbMovies = response.results.map(
        (movie: MovieItem): HomeMovie => ({
          id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path,
          source: 'tmdb'
        })
      );

      console.log('TMDB MOVIES:', tmdbMovies.length);

    } catch (error) {

      console.error('TMDB Error:', error);

      this.errorMessage =
        'Impossible de récupérer les films TMDB.';
    }

    // 2. Récupérer les films ajoutés par Admin depuis Firebase
    try {

      const firebaseMovies: Movie[] =
        await this.adminService.getAdminMovies();

      adminMovies = firebaseMovies.map(
        (movie): HomeMovie => ({
          id: movie.id,
          title: movie.title,
          poster_path: movie.posterPath || null,
          source: 'admin'
        })
      );

      console.log('FIREBASE MOVIES:', firebaseMovies);
      console.log('ADMIN MOVIES:', adminMovies.length);

    } catch (error) {

      console.error('Firebase Movies Error:', error);

      if (!this.errorMessage) {
        this.errorMessage =
          'Impossible de récupérer les films ajoutés par Admin.';
      }
    }

    // 3. Éviter les doublons entre Admin et TMDB
    const adminIds = new Set(
      adminMovies.map(movie => movie.id)
    );

    // 4. Afficher les films Admin + TMDB
    this.movies = [
      ...adminMovies,
      ...tmdbMovies.filter(
        movie => !adminIds.has(movie.id)
      )
    ];

    console.log('TOTAL MOVIES:', this.movies.length);
    console.log('ALL MOVIES:', this.movies);

    // 5. Terminer le chargement et actualiser la vue
    this.isLoading = false;
    this.cdr.detectChanges();
  }
}
