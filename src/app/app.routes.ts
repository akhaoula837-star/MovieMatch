
import type { Routes } from '@angular/router';
<<<<<<< HEAD
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: 'home',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./home/home.page').then((m) => m.HomePage),
  },
  {
=======

export const routes: Routes = [
  {
>>>>>>> origin/feature/movies
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
<<<<<<< HEAD
=======
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.page').then(m => m.HomePage),
  },
  {
    path: 'movie-details/:id',
    loadComponent: () =>
      import('./pages/movie-details/movie-details.page').then(m => m.MovieDetailsPage),
  },
  {
    path: 'favorites',
    loadComponent: () =>
      import('./pages/favorites/favorites.page').then(m => m.FavoritesPage),
  },
  {
    path: 'matching',
    loadComponent: () =>
      import('./pages/matching/matching.page').then(m => m.MatchingPage),
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./pages/profile/profile.page').then(m => m.ProfilePage),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then(m => m.LoginPage),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register.page').then(m => m.RegisterPage),
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin/admin.page').then(m => m.AdminPage),
  },
  {
>>>>>>> origin/feature/movies
    path: '**',
    redirectTo: 'home',
  },
];
