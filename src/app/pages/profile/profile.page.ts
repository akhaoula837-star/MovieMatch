import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { from, of, switchMap } from 'rxjs';
import {
  IonBackButton, IonBadge, IonButton, IonButtons, IonContent, IonHeader,
  IonIcon, IonItem, IonLabel, IonList, IonTitle, IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  personCircleOutline, heartOutline, logOutOutline, shieldCheckmarkOutline,
} from 'ionicons/icons';
import { AuthService } from '../../core/services/auth.service';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  imports: [
    RouterLink, IonBackButton, IonBadge, IonButton, IonButtons, IonContent,
    IonHeader, IonIcon, IonItem, IonLabel, IonList, IonTitle, IonToolbar,
  ],
})
// ProfilePage component displays the user's profile information and provides a logout functionality.
export class ProfilePage {
  private authService = inject(AuthService);
  private userService = inject(UserService);
  private router = inject(Router);

  loggingOut = false;

  // undefined = chargement, null = pas de profil / pas connecté
  profile = toSignal(
    this.authService.user$.pipe(
      switchMap((u) => (u ? from(this.userService.getUserProfile(u.uid)) : of(null))),
    ),
    { initialValue: undefined },
  );

  constructor() {
    addIcons({ personCircleOutline, heartOutline, logOutOutline, shieldCheckmarkOutline });
  }

  async logout() {
    this.loggingOut = true;
    try {
      await this.authService.logout();
      await this.router.navigate(['/login']);
    } finally {
      this.loggingOut = false;
    }
  }
}