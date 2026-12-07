
import { Injectable, inject, Injector, runInInjectionContext } from '@angular/core';

import {
  Firestore,
  collection,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  setDoc
} from '@angular/fire/firestore';

import { User } from '../../models/user.model';
import { Movie } from '../../models/movie.model';

@Injectable({
  providedIn: 'root'
}) //hedhi manha service li bech ykoun accessible fi projet kamel
export class AdminService {

  private firestore = inject(Firestore);
  private injector = inject(Injector);

  // Récupérer tous les utilisateurs
 async getAllUsers(): Promise<User[]> {

  return runInInjectionContext(this.injector, async () => {

    const usersRef = collection(this.firestore, 'users');

    const snapshot = await getDocs(usersRef);

    return snapshot.docs.map(document => ({
      ...document.data(),
      uid: document.id
    } as User));

  });
}

  // Désactiver ou réactiver un compte
 
  // Désactiver ou réactiver un compte et son profil Matching
  async updateUserStatus(uid: string, isActive: boolean): Promise<void> {

    return runInInjectionContext(this.injector, async () => {

      // Mettre à jour le compte utilisateur
      const userRef = doc(this.firestore, `users/${uid}`);

      await updateDoc(userRef, {
        isActive: isActive
      });

      // Vérifier si le profil Matching existe
      const matchingRef = doc(this.firestore, `matchingProfiles/${uid}`);

      const matchingSnapshot = await getDoc(matchingRef);

      // Mettre à jour son statut s'il existe
      if (matchingSnapshot.exists()) {
        await updateDoc(matchingRef, {
          isActive: isActive
        });
      }

    });
  }


  // Ajouter un film dans Firestore
  async addMovie(movie: Movie): Promise<void> {

    return runInInjectionContext(this.injector, () => {
      const movieRef = doc(this.firestore, `movies/${movie.id}`);

      return setDoc(movieRef, movie);
    });
  }

  // Récupérer les films ajoutés par l'administrateur
  async getAdminMovies(): Promise<Movie[]> {
    return runInInjectionContext(this.injector, () => { 
      const moviesRef = collection(this.firestore, 'movies');

      return getDocs(moviesRef).then(snapshot =>
        snapshot.docs.map(document => document.data() as Movie)
      );
    });
  }

}
