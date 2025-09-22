import { inject } from '@angular/core';
import { AuthService } from './../services/auth.service';
import { CanActivateFn } from '@angular/router';

import { Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const isLoginedIn = authService.userData.getValue() !== null;
  if (!isLoginedIn) {
    router.navigate(['/login']);
    return false;
  }
  return true;
};
