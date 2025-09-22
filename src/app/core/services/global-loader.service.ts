import { Injectable } from '@angular/core';
import { signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalLoaderService {
  
   isLoading=signal(false);

  showLoader(){
    this.isLoading.set(true);
  }
  hideLoader(){
    this.isLoading.set(false);
  }
}
