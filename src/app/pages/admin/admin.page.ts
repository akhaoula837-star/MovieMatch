// Page d'administration pour gérer les utilisateurs et les films
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonItem,
  IonInput,
  IonTextarea,
  IonList,
  IonText,
} from '@ionic/angular';// Importation des composants Ionic nécessaires pour l'interface utilisateur

import { AdminService } from '../../core/services/admin.service';
import { User } from '../../models/user.model';
import { Movie } from '../../models/movie.model';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonItem,
    IonInput,
    IonTextarea,
    IonList,
    IonText,
  ],
})
// Classe représentant la page d'administration
export class AdminPage implements OnInit {

  private adminService = inject(AdminService);

  users: User[] = [];

  loading = false;
  savingMovie = false;

  errorMessage = '';
  successMessage = '';

  movieForm = {
    id: null as number | null,
    title: '',
    overview: '',
    releaseDate: '',
    genreIds: '',
    actorIds: '',
    posterPath: '',
  };

  ngOnInit(): void {
    this.loadUsers();
  }

  // Récupérer tous les utilisateurs
  async loadUsers(): Promise<void> {
    this.loading = true;
    this.errorMessage = '';

    try {
      this.users = await this.adminService.getAllUsers();
    } catch (error) {
      this.errorMessage = 'Impossible de récupérer les utilisateurs.';
      console.error(error);
    } finally {
      this.loading = false;
    }
  }

  // Activer ou désactiver un utilisateur
  async toggleUserStatus(user: User): Promise<void> {
    this.errorMessage = '';
    this.successMessage = '';

    const newStatus = !user.isActive;

    try {
      await this.adminService.updateUserStatus(
        user.uid,
        newStatus
      );

      user.isActive = newStatus;

      this.successMessage = 'Statut utilisateur modifié avec succès.';
    } catch (error) {
      this.errorMessage = 'Impossible de modifier le statut.';
      console.error(error);
    }
  }

  // Convertir les identifiants saisis en tableau de nombres
  private parseIds(value: string): number[] {
    return value
      .split(',')
      .map(id => id.trim())
      .filter(id => id !== '')
      .map(Number)
      .filter(id => Number.isInteger(id));
  }

  // Ajouter un film dans Firestore
  async addMovie(): Promise<void> {
    this.errorMessage = '';
    this.successMessage = '';

    if (
      this.movieForm.id === null ||
      !this.movieForm.title.trim()
    ) {
      this.errorMessage = 'Veuillez saisir au minimum un ID et un titre.';
      return;
    }

    this.savingMovie = true;

    const movie: Movie = {
      id: this.movieForm.id,
      title: this.movieForm.title.trim(),
      overview: this.movieForm.overview,
      releaseDate: this.movieForm.releaseDate,
      genreIds: this.parseIds(this.movieForm.genreIds),
      actorIds: this.parseIds(this.movieForm.actorIds),
      posterPath: this.movieForm.posterPath,
      source: 'admin',
      createdAt: new Date(),
    };

    try {
      await this.adminService.addMovie(movie);

      this.successMessage = 'Film ajouté avec succès.';

      this.movieForm = {
        id: null,
        title: '',
        overview: '',
        releaseDate: '',
        genreIds: '',
        actorIds: '',
        posterPath: '',
      };

    } catch (error) {
      this.errorMessage = 'Impossible d’ajouter le film.';
      console.error(error);
    } finally {
      this.savingMovie = false;
    }
  }
}
