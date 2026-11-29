
import { Injectable, inject } from '@angular/core';

import {
  Auth,
  authState,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  deleteUser
} from '@angular/fire/auth';

import type { UserCredential } from 'firebase/auth';
import { UserService } from './user.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private auth = inject(Auth);
  private userService = inject(UserService);

  // Observer l'état de connexion
  user$ = authState(this.auth);

  // Inscription avec création du profil Firestore
  async registerWithProfile(
    email: string,
    password: string,
    profile: {
      nom: string;
      prenom: string;
      age: number;
    }
  ): Promise<UserCredential> {

    const credential = await createUserWithEmailAndPassword(
      this.auth,
      email,
      password
    );

    try {
      await this.userService.createUserProfile(
        credential.user.uid,
        {
          ...profile,
          email
        }
      );

      return credential;

    } catch (error) {
      await deleteUser(credential.user);
      throw error;
    }
  }

  // Connexion
  login(email: string, password: string): Promise<UserCredential> {
    return signInWithEmailAndPassword(
      this.auth,
      email,
      password
    );
  }

  // Déconnexion
  logout(): Promise<void> {
    return signOut(this.auth);
  }
}
