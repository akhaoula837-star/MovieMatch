import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonItem,
  IonInput, IonButton, IonText,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    ReactiveFormsModule, RouterLink, IonContent, IonHeader, IonTitle,
    IonToolbar, IonItem, IonInput, IonButton, IonText,
  ],
})
export class LoginPage {
  private fb = inject(FormBuilder);
  private router = inject(Router);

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
      // TODO: appeler AuthService.login() quand P1 a fini
      await this.router.navigate(['/home']);
    } catch {
      this.errorMessage = 'Email ou mot de passe incorrect';
    } finally {
      this.loading = false;
    }
  }
}