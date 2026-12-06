// Service d'authentification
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
// Service d'authentification pour gérer l'inscription, la connexion et la déconnexion des utilisateurs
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

  // Connexion avec vérification du statut du compte
  async login(
    email: string,
    password: string
  ): Promise<UserCredential> {

    const credential = await signInWithEmailAndPassword(
      this.auth,
      email,
      password
    );

    try {

      // Récupérer le profil depuis Firestore
      const profile = await this.userService.getUserProfile(
        credential.user.uid
      );

      // Vérifier l'existence du profil
      if (!profile) {
        throw new Error('USER_PROFILE_NOT_FOUND');
      }

      // Vérifier si le compte est actif
      if (!profile.isActive) {
        throw new Error('ACCOUNT_DISABLED');
      }

      // Connexion autorisée
      return credential;

    } catch (error) {

      // Déconnecter l'utilisateur si la vérification échoue
      await signOut(this.auth);

      throw error;
    }
  }

  // Déconnexion
  logout(): Promise<void> {
    return signOut(this.auth);
  }
}
