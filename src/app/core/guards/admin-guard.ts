
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map, switchMap, take } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { UserService } from '../services/user.service';
// Guard pour vérifier si l'utilisateur est connecté et a le rôle d'administrateur
export const adminGuard: CanActivateFn = () => {

  const authService = inject(AuthService);
  const userService = inject(UserService);
  const router = inject(Router);

  return authService.user$.pipe(
    take(1),
    switchMap(async (user) => {

      // Vérifier si l'utilisateur est connecté
      if (!user) {
        return router.createUrlTree(['/login']);
      }

      // Récupérer son profil depuis Firestore
      const profile = await userService.getUserProfile(user.uid);

      // Vérifier son rôle et son statut
      if (profile && profile.role === 'admin' && profile.isActive) {
        return true;
      }

      // Refuser l'accès
      return router.createUrlTree(['/home']);
    })
  );
};
