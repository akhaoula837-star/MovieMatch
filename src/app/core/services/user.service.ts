import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  doc,
  setDoc,
  getDoc,
  updateDoc
} from '@angular/fire/firestore';//importation des modules nécessaires pour interagir avec Firestore
import { User } from '../../models/user.model';
@Injectable({
  providedIn: 'root'
})
// Service pour gérer les opérations liées aux utilisateurs dans Firestore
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

    const userSnapshot = await getDoc(userRef);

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

    await updateDoc(userRef, data);
  }
}