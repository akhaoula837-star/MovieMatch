import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import {
  IonBackButton, IonButton, IonButtons, IonContent, IonHeader,
  IonIcon, IonSpinner, IonTitle, IonToolbar,
} from '@ionic/angular';
import { heartHalfOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { trashOutline, heartOutline } from 'ionicons/icons';
import { AuthService } from '../../core/services/auth.service';
import { FavoriteService } from '../../core/services/favorite.service';
import { MovieService, MovieDetails } from '../../services/movie';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.page.html',
  styleUrls: ['./favorites.page.scss'],
  imports: [
    RouterLink, IonBackButton, IonButton, IonButtons, IonContent,
    IonHeader, IonIcon, IonSpinner, IonTitle, IonToolbar,
  ],
})
export class FavoritesPage {
  private authService = inject(AuthService);
  private favoriteService = inject(FavoriteService);
  private movieService = inject(MovieService);

  movies = signal<MovieDetails[]>([]);
  isLoading = signal(true);
  errorMessage = signal('');

  // movieId (TMDB) -> id du document favori dans Firestore
  private favoriteIds = new Map<number, string>();

 constructor() {
  addIcons({
    trashOutline,
    heartOutline,
    heartHalfOutline
  });
}

  ionViewWillEnter() {
    this.load();
  }

  async load() {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.favoriteIds.clear();

    try {
      const user = await firstValueFrom(this.authService.user$);
      if (!user) {
        this.movies.set([]);
        return;
      }

      const favorites = await this.favoriteService.getUserFavorites(user.uid);
      const tmdbFavorites = favorites.filter((f) => f.source === 'tmdb');
      tmdbFavorites.forEach((f) => this.favoriteIds.set(f.movieId, f.id));

      const movies = await Promise.all(
        tmdbFavorites.map((f) =>
          firstValueFrom(this.movieService.getMovieDetails(f.movieId)),
        ),
      );
      this.movies.set(movies);
    } catch {
      this.errorMessage.set('Impossible de charger vos favoris.');
    } finally {
      this.isLoading.set(false);
    }
  }

  async remove(movie: MovieDetails) {
    const favoriteId = this.favoriteIds.get(movie.id);
    if (!favoriteId) return;

    try {
      await this.favoriteService.removeFavorite(favoriteId);
      this.favoriteIds.delete(movie.id);
      this.movies.update((list) => list.filter((m) => m.id !== movie.id));
    } catch {
      this.errorMessage.set('Suppression impossible.');
    }
  }

}