import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  doc,
  setDoc,
  getDoc,
  updateDoc
} from '@angular/fire/firestore'; // Importation des fonctions Firestore nécessaires pour la gestion des profils utilisateurs

import { User } from '../../models/user.model';
@Injectable({
  providedIn: 'root'
}) 
export class UserService {

  private firestore = inject(Firestore);

  // Créer le profil d'un utilisateur dans Firestore
  async createUserProfile(
    uid: string,
    profile: Pick<User, 'nom' | 'prenom' | 'age' | 'email'>
  ): Promise<void> {

    const userData: User = {
      uid: uid,
      nom: profile.nom,
      prenom: profile.prenom,
      age: profile.age,
      email: profile.email,
      role: 'user',
      isActive: true,
      createdAt: new Date()
    };

    const userRef = doc(this.firestore, `users/${uid}`);

    await setDoc(userRef, userData);
  }

  // Récupérer le profil d'un utilisateur
  async getUserProfile(uid: string): Promise<User | null> {

    const userRef = doc(this.firestore, `users/${uid}`);

    const userSnapshot = await getDoc(userRef); //getDoc pour récupérer le document utilisateur depuis Firestore

    if (userSnapshot.exists()) {
      return userSnapshot.data() as User; 
    }

    return null;
  }

  // Modifier les informations personnelles
  async updateUserProfile(
    uid: string,
    data: Partial<Pick<User, 'nom' | 'prenom' | 'age'>>
  ): Promise<void> {

    const userRef = doc(this.firestore, `users/${uid}`);

    await updateDoc(userRef, data); //updateDoc pour mettre à jour le document utilisateur dans Firestore
  }
}