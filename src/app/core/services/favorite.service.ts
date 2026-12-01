
import { Injectable, inject } from '@angular/core';

import {
  Firestore,
  collection,
  doc,
  setDoc,
  getDocs,
  query,
  where,
  deleteDoc
} from '@angular/fire/firestore';

import { Favorite } from '../../models/favorite.model';

@Injectable({
  providedIn: 'root'
})
export class FavoriteService {

  private firestore = inject(Firestore);

  // Ajouter un film aux favoris
  async addFavorite(
    userId: string,
    movieId: number,
    source: 'tmdb' | 'admin'
  ): Promise<void> {

    const favoriteId = `${userId}_${source}_${movieId}`;

    const favorite: Favorite = {
      id: favoriteId,
      userId: userId,
      movieId: movieId,
      source: source,
      addedAt: new Date()
    };

    const favoriteRef = doc(
      this.firestore,
      `favorites/${favoriteId}`
    );

    await setDoc(favoriteRef, favorite);
  }

  // Récupérer les favoris d'un utilisateur
  async getUserFavorites(userId: string): Promise<Favorite[]> {

    const favoritesRef = collection(this.firestore, 'favorites');

    const favoritesQuery = query(
      favoritesRef,
      where('userId', '==', userId)
    );

    const snapshot = await getDocs(favoritesQuery);

    return snapshot.docs.map(document =>
      document.data() as Favorite
    );
  }

  // Supprimer un favori
  async removeFavorite(favoriteId: string): Promise<void> {

    const favoriteRef = doc(
      this.firestore,
      `favorites/${favoriteId}`
    );

    await deleteDoc(favoriteRef);
  }
}
