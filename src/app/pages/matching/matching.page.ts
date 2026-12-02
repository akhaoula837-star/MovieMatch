
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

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

  isLoading = false;
  hasSearched = false;
  errorMessage = '';

  // Les résultats seront chargés depuis Firebase
  matches: any[] = [];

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

    try {
      // La logique de matching sera connectée à Firebase
      this.matches = [];
      this.hasSearched = true;

    } catch (error) {
      console.error('Matching error:', error);
      this.errorMessage = 'Impossible de trouver des matches.';
    } finally {
      this.isLoading = false;
    }
  }
}
