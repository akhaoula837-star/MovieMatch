// Page d'inscription pour les nouveaux utilisateurs
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';

import { Router, RouterLink } from '@angular/router';

import {
  IonButton,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import { AuthService } from '../../core/services/auth.service';

// Vérifier que password et confirmPassword sont identiques
function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;

  return password === confirm ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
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
// Classe représentant la page d'inscription
export class RegisterPage {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService);

  loading = false;
  errorMessage = '';

  form = this.fb.nonNullable.group(
    {
      nom: ['', [Validators.required, Validators.minLength(2)]],
      prenom: ['', [Validators.required, Validators.minLength(2)]],
      age: [
        null as number | null,
        [Validators.required, Validators.min(1), Validators.max(120)],
      ],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: passwordsMatch },
  );

  async onSubmit(): Promise<void> {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    try {
      const {
        nom,
        prenom,
        age,
        email,
        password,
      } = this.form.getRawValue();

      if (age === null) {
        this.errorMessage = 'Veuillez saisir votre âge.';
        return;
      }

      // Création du compte Firebase et du profil Firestore
      await this.authService.registerWithProfile(
        email,
        password,
        {
          nom,
          prenom,
          age,
        },
      );

      // Redirection après inscription
      await this.router.navigate(['/home']);

    } catch (error: unknown) {

      const firebaseError = error as {
        code?: string;
        message?: string;
      };

      if (firebaseError.code === 'auth/email-already-in-use') {
        this.errorMessage = 'Cette adresse email est déjà utilisée.';

      } else if (firebaseError.code === 'auth/invalid-email') {
        this.errorMessage = 'Adresse email invalide.';

      } else if (firebaseError.code === 'auth/weak-password') {
        this.errorMessage = 'Le mot de passe est trop faible.';

      } else {
        this.errorMessage = "Erreur lors de l'inscription. Réessayez.";
      }

      console.error('Erreur inscription :', error);

    } finally {
      this.loading = false;
    }
  }
}
