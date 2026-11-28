
import { Injectable, inject } from '@angular/core';

import {
  Auth,
  authState,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from '@angular/fire/auth';

import type { UserCredential } from 'firebase/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private auth = inject(Auth);

  // Observer l'état de connexion de l'utilisateur
  user$ = authState(this.auth);

  // Inscription
  register(email: string, password: string): Promise<UserCredential> {
    return createUserWithEmailAndPassword(
      this.auth,
      email,
      password
    );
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
