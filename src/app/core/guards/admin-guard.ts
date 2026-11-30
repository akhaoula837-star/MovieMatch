
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map, take, switchMap, from, of, catchError } from 'rxjs';

import { AuthService } from '../services/auth.service';
import { UserService } from '../services/user.service';

export const authGuard: CanActivateFn = (_route, state) => {

  const authService = inject(AuthService);
  const userService = inject(UserService);
  const router = inject(Router);

  return authService.user$.pipe(
    take(1),

    switchMap(user => {

      // Vérifier la connexion
      if (!user) {
        return of(
          router.createUrlTree(['/login'], {
            queryParams: { returnUrl: state.url }
          })
        );
      }

      // Vérifier le profil Firestore
      return from(
        userService.getUserProfile(user.uid)
      ).pipe(

        map(profile => {

          // Autoriser uniquement les comptes actifs
          if (profile && profile.isActive) {
            return true;
          }

          return router.createUrlTree(['/login']);
        }),

        // Refuser l'accès si la lecture Firestore échoue
        catchError(() =>
          of(router.createUrlTree(['/login']))
        )
      );
    })
  );
};
