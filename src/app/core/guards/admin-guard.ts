// Guard pour vérifier si l'utilisateur est un administrateur et si son compte est actif
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { take, switchMap, from, of, catchError, map } from 'rxjs';

import { AuthService } from '../services/auth.service';
import { UserService } from '../services/user.service';

export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const userService = inject(UserService);
  const router = inject(Router);

  return authService.user$.pipe(
    take(1),
    switchMap(user => {
      // Vérifier si l'utilisateur est connecté
      if (!user) {
        return of(router.createUrlTree(['/login']));
      }

      // Récupérer son profil Firestore
      return from(userService.getUserProfile(user.uid)).pipe(
        map(profile => {
          // Vérifier le rôle et l'état du compte
          if (profile && profile.role === 'admin' && profile.isActive) {
            return true;
          }

          return router.createUrlTree(['/home']);
        }),
        catchError(() => of(router.createUrlTree(['/home'])))
      );
    })
  );
};
