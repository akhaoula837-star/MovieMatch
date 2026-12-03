
import { Injectable, inject, Injector, runInInjectionContext } from '@angular/core';

import {
  Firestore,
  collection,
  getDocs,
  doc,
  updateDoc,
  setDoc
} from '@angular/fire/firestore';

import { User } from '../../models/user.model';
import { Movie } from '../../models/movie.model';

@Injectable({
  providedIn: 'root'
})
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
  async updateUserStatus(uid: string, isActive: boolean): Promise<void> {

    return runInInjectionContext(this.injector, () => {
      const userRef = doc(this.firestore, `users/${uid}`);

      return updateDoc(userRef, {
        isActive: isActive
      });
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
