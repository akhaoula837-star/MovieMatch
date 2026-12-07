// Auth Guard pour protéger les routes nécessitant une authentification et un profil utilisateur actif
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map, take, switchMap, from, of, catchError } from 'rxjs';

import { AuthService } from '../services/auth.service';
import { UserService } from '../services/user.service';

// Fonction de garde d'authentification
export const authGuard: CanActivateFn = (_route, state) => {
  const authService = inject(AuthService);
  const userService = inject(UserService);
  const router = inject(Router);

  return authService.user$.pipe(
    take(1),// Prendre la première valeur émise par l'observable user$
    switchMap(user => {// Passer à un nouvel observable basé sur l'utilisateur actuel
      // Vérifier si l'utilisateur est connecté
      if (!user) {
        return of(router.createUrlTree(['/login'], {
          queryParams: { returnUrl: state.url }
        }));
      }

      // Vérifier son profil Firestore
      return from(userService.getUserProfile(user.uid)).pipe(
        map(profile => {
          // Autoriser uniquement les comptes actifs
          if (profile && profile.isActive) {
            return true;
          }

          return router.createUrlTree(['/login']);
        }),
        catchError(() => of(router.createUrlTree(['/login'])))
      );
    })
  );
};
