
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonInput,
  IonButton,
  IonText,
} from '@ionic/angular';

import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonItem,
    IonInput,
    IonButton,
    IonText,
  ],
})
export class LoginPage {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService);

  loading = false;
  errorMessage = '';

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    try {
      const { email, password } = this.form.getRawValue();

      // Vérifier les identifiants avec Firebase
      await this.authService.login(email, password);

      // Connexion réussie
      await this.router.navigate(['/home']);

    } catch (error: unknown) {
      const authError = error as {
        code?: string;
        message?: string;
      };

      if (authError.message === 'ACCOUNT_DISABLED') {
        this.errorMessage = 'Votre compte est désactivé. Contactez l’administrateur.';
      } else if (authError.message === 'USER_PROFILE_NOT_FOUND') {
        this.errorMessage = 'Profil utilisateur introuvable.';
      } else if (
        authError.code === 'auth/invalid-credential' ||
        authError.code === 'auth/user-not-found' ||
        authError.code === 'auth/wrong-password'
      ) {
        this.errorMessage = 'Email ou mot de passe incorrect.';
      } else {
        this.errorMessage = 'Erreur de connexion. Veuillez réessayer.';
      }

      console.error('Erreur de connexion :', error);

    } finally {
      this.loading = false;
    }
  }
}
