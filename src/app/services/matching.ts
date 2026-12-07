
import { Injectable, inject, Injector, runInInjectionContext } from '@angular/core';

import {
  Firestore,
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  query,
  where
} from '@angular/fire/firestore'; // Importation des fonctions nécessaires pour interagir avec Firestore, la base de données NoSQL de Firebase.

import { firstValueFrom } from 'rxjs';

import { MatchingProfile } from '../models/matching-profile.model';
import { FavoriteService } from '../core/services/favorite.service';
import { MovieService } from './movie';

export interface MatchingResult extends MatchingProfile {
  score: number;
}
@Injectable({
  providedIn: 'root'
})

export class MatchingService {

  private firestore = inject(Firestore);
  private injector = inject(Injector);
  private favoriteService = inject(FavoriteService);
  private movieService = inject(MovieService);

  // Générer automatiquement le profil Matching
  async generateMatchingProfile(userId: string): Promise<MatchingProfile> {

    return runInInjectionContext(this.injector, async () => {

      // 1. Vérifier le compte utilisateur
      const userRef = doc(this.firestore, `users/${userId}`);
      const userSnapshot = await getDoc(userRef);

      if (!userSnapshot.exists()) {
        throw new Error('Utilisateur introuvable.');
      }

      const userData = userSnapshot.data();

      if (userData['isActive'] !== true) {
        throw new Error('Ce compte est désactivé.');
      }

      // 2. Récupérer les favoris
      const favorites = await this.favoriteService.getUserFavorites(userId);
     


      const favoriteMovieIds = new Set<number>();
      const genreIds = new Set<number>();
      const actorIds = new Set<number>();
      const favoriteYears = new Set<number>();

      // 3. Analyser chaque film favori
      for (const favorite of favorites) {

        favoriteMovieIds.add(favorite.movieId);

        if (favorite.source === 'tmdb') {

          // Récupérer les détails et les acteurs depuis TMDB
          const [details, credits] = await Promise.all([
            firstValueFrom(
              this.movieService.getMovieDetails(favorite.movieId)
            ),
            firstValueFrom(
              this.movieService.getMovieCredits(favorite.movieId)
            )
          ]);

          details.genres.forEach(genre => {
            genreIds.add(genre.id);
          });

          // Conserver les 10 premiers acteurs
          credits.cast.slice(0, 10).forEach(actor => {
            actorIds.add(actor.id);
          });

          if (details.release_date) {
            const year = Number(details.release_date.substring(0, 4));

            if (Number.isInteger(year) && year > 0) {
              favoriteYears.add(year);
            }
          }

        } else if (favorite.source === 'admin') {

          // Récupérer le film ajouté par l'administrateur
          const movieRef = doc(
            this.firestore,
            `movies/${favorite.movieId}`
          );

          const movieSnapshot = await getDoc(movieRef);

          if (movieSnapshot.exists()) {

            const movie = movieSnapshot.data();

            (movie['genreIds'] as number[]).forEach(id => {
              genreIds.add(id);
            });

            (movie['actorIds'] as number[]).forEach(id => {
              actorIds.add(id);
            });

            const releaseDate = movie['releaseDate'] as string;

            if (releaseDate) {
              const year = Number(releaseDate.substring(0, 4));

              if (Number.isInteger(year) && year > 0) {
                favoriteYears.add(year);
              }
            }
          }
        }
      }

      // 4. Construire le profil Matching
      const profile: MatchingProfile = {
        userId,
        nom: userData['nom'],
        prenom: userData['prenom'],
        favoriteMovieIds: Array.from(favoriteMovieIds),
        genreIds: Array.from(genreIds),
        actorIds: Array.from(actorIds),
        favoriteYears: Array.from(favoriteYears),
        isActive: true,
        updatedAt: new Date()
      };

      // 5. Enregistrer le profil dans Firestore
      const matchingRef = doc(
        this.firestore,
        `matchingProfiles/${userId}`
      );

      await setDoc(matchingRef, profile);

      return profile;
    });
    
  }
  // Rechercher les utilisateurs compatibles
async findMatches(userId: string): Promise<MatchingResult[]> {

  // Générer ou actualiser le profil de l'utilisateur connecté
  const currentProfile = await this.generateMatchingProfile(userId);

  return runInInjectionContext(this.injector, async () => {

    // Récupérer uniquement les profils actifs
    const profilesRef = collection(this.firestore, 'matchingProfiles');

    const activeProfilesQuery = query(
      profilesRef,
      where('isActive', '==', true)
    );

    const snapshot = await getDocs(activeProfilesQuery);
    

    const results: MatchingResult[] = [];

    // Comparer avec les autres utilisateurs
    for (const document of snapshot.docs) {

      const otherProfile = document.data() as MatchingProfile;

      // Ne pas comparer l'utilisateur avec lui-même
      if (otherProfile.userId === userId) {
        continue;
      }

      // Calculer les ressemblances
      const movieScore = this.calculateSimilarity(
        currentProfile.favoriteMovieIds,
        otherProfile.favoriteMovieIds
      );

      const genreScore = this.calculateSimilarity(
        currentProfile.genreIds,
        otherProfile.genreIds
      );

      const actorScore = this.calculateSimilarity(
        currentProfile.actorIds,
        otherProfile.actorIds
      );

      const yearScore = this.calculateSimilarity(
        currentProfile.favoriteYears,
        otherProfile.favoriteYears
      );

      // Calculer le score final sur 100
      const score = Math.round(
        movieScore * 40 +
        genreScore * 30 +
        actorScore * 20 +
        yearScore * 10
      );

      // Garder les utilisateurs ayant une compatibilité
      if (score > 0) {
        results.push({
          ...otherProfile,
          score
        });
      }
    }

    // Trier du score le plus élevé au plus faible
    return results.sort((a, b) => b.score - a.score);
  });
}


// Calculer la similarité entre deux listes
private calculateSimilarity(
  list1: number[],
  list2: number[]
): number {

  const set1 = new Set(list1);
  const set2 = new Set(list2);

  const intersection = [...set1].filter(
    item => set2.has(item)
  ).length;

  const union = new Set([...set1, ...set2]).size;

  if (union === 0) {
    return 0;
  }

  return intersection / union;
}
}