import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { GlobalLoaderService } from '../services/global-loader.service';
import { finalize } from 'rxjs/operators';

export const globalLoaderInterceptor: HttpInterceptorFn = (req, next) => {
  const globalLoaderService = inject(GlobalLoaderService);
  globalLoaderService.showLoader();
  return next(req).pipe(
    finalize(() => {
      globalLoaderService.hideLoader();
    })
  );
};
