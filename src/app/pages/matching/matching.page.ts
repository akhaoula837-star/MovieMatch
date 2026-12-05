
import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { firstValueFrom } from 'rxjs';

import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonSpinner,
  IonTitle,
  IonToolbar
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  heartHalfOutline,
  filmOutline,
  heartOutline,
  searchOutline,
  peopleOutline,
  sparklesOutline,
  heart,
  personCircleOutline,
  sadOutline
} from 'ionicons/icons';

import { AuthService } from '../../core/services/auth.service';
import {
  MatchingService,
  MatchingResult
} from '../../services/matching';

@Component({
  selector: 'app-matching',
  templateUrl: './matching.page.html',
  styleUrls: ['./matching.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonBackButton,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonIcon,
    IonSpinner,
    IonTitle,
    IonToolbar
  ]
})
export class MatchingPage {

  private authService = inject(AuthService);
  private matchingService = inject(MatchingService);
  private cdr = inject(ChangeDetectorRef);
  isLoading = false;
  hasSearched = false;
  errorMessage = '';

  matches: MatchingResult[] = [];

  constructor() {
    addIcons({
      heartHalfOutline,
      filmOutline,
      heartOutline,
      searchOutline,
      peopleOutline,
      sparklesOutline,
      heart,
      personCircleOutline,
      sadOutline
    });
  }

  async findMatches() {

    this.isLoading = true;
    this.errorMessage = '';
    this.hasSearched = false;
    this.matches = [];

    try {

      // 1. Récupérer l'utilisateur connecté
      const user = await firstValueFrom(
        this.authService.user$
      );

      if (!user) {
        throw new Error('Vous devez être connecté.');
      }

      // 2. Rechercher les utilisateurs compatibles
      this.matches = await this.matchingService.findMatches(
        user.uid
      );
      

      // 3. Afficher les résultats
      this.hasSearched = true;

    } catch (error) {

      console.error('Matching error:', error);

      this.errorMessage =
        error instanceof Error
          ? error.message
          : 'Impossible de trouver des matches.';

    } finally {
  this.isLoading = false;

  this.cdr.detectChanges();
}
  }
}
