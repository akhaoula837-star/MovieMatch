// Définition des routes de l'application
import type { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth-guard';
import { adminGuard } from './core/guards/admin-guard';
// Configuration des routes
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },

  // Pages publiques
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register.page').then((m) => m.RegisterPage),
  },
 {
  path: 'movie-details/:id',
  loadComponent: () =>
    import('./pages/movie-details/movie-details.page')
      .then((m) => m.MovieDetailsPage),
},

  // Pages réservées aux utilisateurs connectés
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/profile/profile.page').then((m) => m.ProfilePage),
  },
  {
    path: 'favorites',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/favorites/favorites.page').then(
        (m) => m.FavoritesPage
      ),
  },
  {
    path: 'matching',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/matching/matching.page').then(
        (m) => m.MatchingPage
      ),
  },

  // Page réservée à l'administrateur
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./pages/admin/admin.page').then((m) => m.AdminPage),
  },

  // Routes inconnues
  {
    path: '**',
    redirectTo: 'home',
  },
];
