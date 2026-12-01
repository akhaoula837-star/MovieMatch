
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonButtons,
  IonIcon,
  IonSpinner
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  heartOutline
} from 'ionicons/icons';

import { MovieService } from '../../services/movie';
import { finalize, timeout } from 'rxjs';

@Component({
  selector: 'app-movie-details',
  templateUrl: './movie-details.page.html',
  styleUrls: ['./movie-details.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonButtons,
    IonIcon,
    IonSpinner
  ]
})
export class MovieDetailsPage implements OnInit {

  private route = inject(ActivatedRoute);
  private movieService = inject(MovieService);
private cdr = inject(ChangeDetectorRef);
  movie: any = null;
  isLoading = false;
  errorMessage = '';

  constructor() {
    addIcons({
      arrowBackOutline,
      heartOutline
    });
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id || isNaN(id)) {
      this.errorMessage = 'Identifiant du film invalide.';
      return;
    }

    this.loadMovieDetails(id);
  }

  loadMovieDetails(id: number): void {
  this.isLoading = true;
  this.errorMessage = '';

  this.movieService.getMovieDetails(id)
    .pipe(
      timeout(15000),
      finalize(() => {
        this.isLoading = false;
        this.cdr.detectChanges();
        console.log('Loading finished');
      })
    )
    .subscribe({
      next: (response) => {
        this.movie = response;
        this.cdr.detectChanges();
        console.log('Movie received:', response);
      },
      error: (error) => {
        console.error('Movie details error:', error);

        this.errorMessage = error.name === 'TimeoutError'
          ? 'Le serveur met trop de temps à répondre.'
          : 'Impossible de récupérer les détails du film.';
      }
    });
}
get posterUrl(): string {
  return this.movie?.poster_path
    ? 'https://image.tmdb.org/t/p/w500' + this.movie.poster_path
    : 'assets/no-image.png';
}

get backdropUrl(): string {
  return this.movie?.backdrop_path
    ? 'https://image.tmdb.org/t/p/original' + this.movie.backdrop_path
    : '';
}

get genres(): string {
  return this.movie?.genres
    ?.map((genre: any) => genre.name)
    .join(' • ') || 'Non spécifié';
}
}
