
import { Injectable, inject } from '@angular/core';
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

  // Récupérer tous les utilisateurs
  async getAllUsers(): Promise<User[]> {
    const usersRef = collection(this.firestore, 'users');
    const snapshot = await getDocs(usersRef);

    return snapshot.docs.map(document => document.data() as User);
  }

  // Désactiver ou réactiver un compte
  async updateUserStatus(uid: string, isActive: boolean): Promise<void> {
    const userRef = doc(this.firestore, `users/${uid}`);

    await updateDoc(userRef, {
      isActive: isActive
    });
  }

  // Ajouter un film dans Firestore
  async addMovie(movie: Movie): Promise<void> {
    const movieRef = doc(this.firestore, `movies/${movie.id}`);

    await setDoc(movieRef, movie);
  }
}

